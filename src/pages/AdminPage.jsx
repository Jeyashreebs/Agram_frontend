import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardList,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  RefreshCw,
  UsersRound,
} from "lucide-react";
import "../admin.css";

const sections = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "enquiries", label: "Enquiries", icon: ClipboardList },
  { id: "applications", label: "Membership applications", icon: UsersRound },
];

const enquiryStatuses = ["NEW", "IN_PROGRESS", "RESOLVED", "SPAM"];
const applicationStatuses = ["PENDING", "APPROVED", "REJECTED"];

async function apiRequest(path, options = {}) {
  let response;
  try {
    response = await fetch(`/api/admin${path}`, {
      credentials: "include",
      ...options,
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Cannot reach the admin API. Start the backend, check FRONTEND_ORIGIN, and confirm MySQL is running.");
  }

  if (response.status === 204) {
    return null;
  }

  const body = await response.text();
  let result = null;
  if (body) {
    try {
      result = JSON.parse(body);
    } catch {
      const message = response.status >= 500
        ? "The admin service is unavailable. Check the backend and database connection."
        : "The admin service returned an invalid response.";
      const error = new Error(message);
      error.status = response.status;
      throw error;
    }
  }

  if (!response.ok) {
    const message = response.status >= 500
      ? "The admin service is unavailable. Check the backend logs and database connection."
      : result?.error || "The request could not be completed.";
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  if (!body) {
    throw new Error("The admin API returned an empty response. Check that the backend is running.");
  }

  return result;
}

function formatDate(value) {
  return new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function StatusPill({ status }) {
  return <span className={`admin-status status-${status.toLowerCase()}`}>{status.replaceAll("_", " ")}</span>;
}

function AdminPage() {
  const [admin, setAdmin] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [sessionError, setSessionError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [overview, setOverview] = useState(null);
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [pageError, setPageError] = useState("");
  const [busyRecordId, setBusyRecordId] = useState(null);
  const [enquiryEdits, setEnquiryEdits] = useState({});

  useEffect(() => {
    let active = true;
    apiRequest("/session")
      .then(({ admin: authenticatedAdmin }) => {
        if (active) setAdmin(authenticatedAdmin);
      })
      .catch((error) => {
        if (active && error.status !== 401) {
          setSessionError(error.message);
        }
      })
      .finally(() => {
        if (active) setSessionLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!admin) return undefined;

    let active = true;
    setPageError("");
    setIsLoading(true);
    setOverview(null);
    setRecords([]);

    const query = statusFilter === "ALL" ? "" : `?status=${statusFilter}`;
    const path = activeSection === "overview"
      ? "/overview"
      : activeSection === "enquiries"
        ? `/enquiries${query}`
        : `/membership-applications${query}`;

    apiRequest(path)
      .then((result) => {
        if (!active) return;
        if (activeSection === "overview") {
          setOverview(result);
        } else {
          setRecords(activeSection === "enquiries" ? result.enquiries : result.applications);
        }
      })
      .catch((error) => {
        if (active) {
          if (error.status === 401) {
            setAdmin(null);
          } else {
            setPageError(error.message);
          }
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [admin, activeSection, statusFilter]);

  async function signIn(event) {
    event.preventDefault();
    setSessionError("");
    setIsSigningIn(true);
    try {
      const result = await apiRequest("/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setAdmin(result.admin);
      setPassword("");
    } catch (error) {
      setSessionError(error.message);
    } finally {
      setIsSigningIn(false);
    }
  }

  async function signOut() {
    setPageError("");
    try {
      await apiRequest("/logout", { method: "POST" });
      setAdmin(null);
      setOverview(null);
      setRecords([]);
      setActiveSection("overview");
      setStatusFilter("ALL");
    } catch (error) {
      if (error.status === 401) {
        setAdmin(null);
      } else {
        setPageError(error.message);
      }
    }
  }

  async function updateEnquiry(enquiry) {
    const status = enquiryEdits[enquiry.id] || enquiry.status;
    setBusyRecordId(enquiry.id);
    setPageError("");
    try {
      const result = await apiRequest(`/enquiries/${enquiry.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setRecords((current) => current.map((item) => item.id === enquiry.id ? result.enquiry : item));
      setEnquiryEdits((current) => ({ ...current, [enquiry.id]: status }));
    } catch (error) {
      if (error.status === 401) {
        setAdmin(null);
      } else {
        setPageError(error.message);
      }
    } finally {
      setBusyRecordId(null);
    }
  }

  async function reviewApplication(application, status) {
    setBusyRecordId(application.id);
    setPageError("");
    try {
      const result = await apiRequest(`/membership-applications/${application.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      setRecords((current) => statusFilter === "PENDING"
        ? current.filter((item) => item.id !== application.id)
        : current.map((item) => item.id === application.id ? result.application : item));
    } catch (error) {
      if (error.status === 401) {
        setAdmin(null);
      } else {
        setPageError(error.message);
      }
    } finally {
      setBusyRecordId(null);
    }
  }

  if (sessionLoading) {
    return (
      <main className="admin-login-page">
        <p className="admin-loading" role="status">Loading admin portal...</p>
      </main>
    );
  }

  if (!admin) {
    return (
      <main className="admin-login-page">
        <section className="admin-login-card" aria-labelledby="admin-login-title">
          <a className="admin-brand" href="/" aria-label="LIFEORA home">
            <img src="/images/lifeora-logo.png" alt="LIFEORA" />
            <span><small>ADMIN PORTAL</small></span>
          </a>
          <p className="admin-eyebrow">SECURE ADMINISTRATION</p>
          <h1 id="admin-login-title">Welcome back</h1>
          <p className="admin-login-description">Sign in to manage society enquiries and membership applications.</p>
          <form className="admin-login-form" onSubmit={signIn}>
            <label>
              Email address
              <input
                autoComplete="username"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                maxLength="191"
                required
              />
            </label>
            <label>
              Password
              <input
                autoComplete="current-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                maxLength="1024"
                required
              />
            </label>
            {sessionError && <p className="admin-alert" role="alert">{sessionError}</p>}
            <button className="admin-primary-button" type="submit" disabled={isSigningIn}>
              {isSigningIn ? "Signing in..." : "Sign in"}
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </form>
          <a className="admin-home-link" href="/"><ArrowLeft size={15} aria-hidden="true" /> Back to website</a>
        </section>
      </main>
    );
  }

  const activeSectionLabel = sections.find((section) => section.id === activeSection)?.label;

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <a className="admin-brand admin-brand-sidebar" href="/">
          <img src="/images/lifeora-logo.png" alt="LIFEORA" />
          <span><small>ADMIN</small></span>
        </a>
        <p className="admin-nav-label">WORKSPACE</p>
        <nav className="admin-nav" aria-label="Admin sections">
          {sections.map(({ id, label, icon: Icon }) => (
            <button
              className={activeSection === id ? "is-active" : ""}
              key={id}
              type="button"
              onClick={() => {
                setActiveSection(id);
                setStatusFilter("ALL");
              }}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </button>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <span className="admin-online-dot" />
          <span>Admin session active</span>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-eyebrow">LIFEORA ADMINISTRATION</p>
            <h1>{activeSectionLabel}</h1>
          </div>
          <div className="admin-user">
            <a className="admin-back-link" href="/">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to website</span>
            </a>
            <span className="admin-user-avatar">{admin.name.slice(0, 1).toUpperCase()}</span>
            <span className="admin-user-name">{admin.name}</span>
            <button type="button" className="admin-logout-button" onClick={signOut}>
              <LogOut size={17} aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </div>
        </header>

        <main className="admin-content">
          {pageError && <p className="admin-alert" role="alert">{pageError}</p>}
          {isLoading ? (
            <p className="admin-loading" role="status">Loading {activeSectionLabel?.toLowerCase()}...</p>
          ) : activeSection === "overview" && overview ? (
            <Overview
              overview={overview}
              onOpenSection={(section) => setActiveSection(section)}
            />
          ) : activeSection === "enquiries" ? (
            <section aria-labelledby="enquiries-heading">
              <div className="admin-section-heading">
                <div>
                  <p className="admin-eyebrow">INBOX</p>
                  <h2 id="enquiries-heading">Contact enquiries</h2>
                </div>
                <select
                  aria-label="Filter enquiries by status"
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                >
                  <option value="ALL">All statuses</option>
                  {enquiryStatuses.map((status) => <option key={status} value={status}>{status.replaceAll("_", " ")}</option>)}
                </select>
              </div>
              <div className="admin-record-list">
                {records.map((enquiry) => (
                  <article className="admin-record-card" key={enquiry.id}>
                    <div className="admin-record-topline">
                      <div>
                        <h3>{enquiry.name}</h3>
                        <p>{enquiry.email}{enquiry.phone ? ` · ${enquiry.phone}` : ""}</p>
                      </div>
                      <StatusPill status={enquiry.status} />
                    </div>
                    <p className="admin-record-subject">{enquiry.subject || "General enquiry"}</p>
                    <p className="admin-record-message">{enquiry.message}</p>
                    <div className="admin-record-footer">
                      <time dateTime={enquiry.createdAt}>{formatDate(enquiry.createdAt)}</time>
                      <div className="admin-record-actions">
                        <select
                          aria-label={`Status for enquiry from ${enquiry.name}`}
                          value={enquiryEdits[enquiry.id] || enquiry.status}
                          onChange={(event) => setEnquiryEdits((current) => (
                            { ...current, [enquiry.id]: event.target.value }
                          ))}
                        >
                          {enquiryStatuses.map((status) => <option key={status} value={status}>{status.replaceAll("_", " ")}</option>)}
                        </select>
                        <button
                          className="admin-small-button"
                          type="button"
                          onClick={() => updateEnquiry(enquiry)}
                          disabled={busyRecordId === enquiry.id}
                        >
                          {busyRecordId === enquiry.id ? "Saving..." : "Save status"}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
                {!records.length && <EmptyState message="No enquiries match this filter." />}
              </div>
            </section>
          ) : activeSection === "applications" ? (
            <section aria-labelledby="applications-heading">
              <div className="admin-section-heading">
                <div>
                  <p className="admin-eyebrow">MEMBERSHIP</p>
                  <h2 id="applications-heading">Membership applications</h2>
                </div>
                <select
                  aria-label="Filter applications by status"
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                >
                  <option value="ALL">All statuses</option>
                  {applicationStatuses.map((status) => <option key={status} value={status}>{status}</option>)}
                </select>
              </div>
              <div className="admin-record-list">
                {records.map((application) => (
                  <article className="admin-record-card" key={application.id}>
                    <div className="admin-record-topline">
                      <div>
                        <h3>{application.fullName}</h3>
                        <p>{application.email || "No email provided"} · {application.phone}</p>
                      </div>
                      <StatusPill status={application.status} />
                    </div>
                    {application.member?.membershipId && (
                      <p className="admin-record-subject">Member ID: {application.member.membershipId}</p>
                    )}
                    {application.address && <p className="admin-record-message">{application.address}</p>}
                    {application.message && <p className="admin-record-message">{application.message}</p>}
                    <p className="admin-record-consent">
                      Consent recorded: {application.consent ? "Yes" : "No"}
                    </p>
                    <div className="admin-record-footer">
                      <time dateTime={application.createdAt}>{formatDate(application.createdAt)}</time>
                      {application.status === "PENDING" && (
                        <div className="admin-record-actions">
                          <button
                            className="admin-small-button is-secondary"
                            type="button"
                            onClick={() => reviewApplication(application, "REJECTED")}
                            disabled={busyRecordId === application.id}
                          >
                            Reject
                          </button>
                          <button
                            className="admin-small-button"
                            type="button"
                            onClick={() => reviewApplication(application, "APPROVED")}
                            disabled={busyRecordId === application.id || !application.consent}
                            title={!application.consent ? "Applicant consent is required for approval." : undefined}
                          >
                            {busyRecordId === application.id ? "Saving..." : "Approve"}
                            <Check size={15} aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                ))}
                {!records.length && <EmptyState message="No membership applications match this filter." />}
              </div>
            </section>
          ) : null}
        </main>
      </div>
    </div>
  );
}

function Overview({ overview, onOpenSection }) {
  const stats = [
    { label: "Open enquiries", value: overview.counts.openEnquiries, icon: ClipboardList, section: "enquiries" },
    { label: "Pending applications", value: overview.counts.pendingApplications, icon: HeartHandshake, section: "applications" },
    { label: "Active members", value: overview.counts.activeMembers, icon: UsersRound },
  ];

  return (
    <div className="admin-overview">
      <div className="admin-welcome">
        <div>
          <p className="admin-eyebrow">AT A GLANCE</p>
          <h2>Community activity</h2>
          <p>Review new messages and membership applications from your workspace.</p>
        </div>
        <span className="admin-welcome-icon"><HeartHandshake size={28} aria-hidden="true" /></span>
      </div>
      <div className="admin-stat-grid">
        {stats.map(({ label, value, icon: Icon, section }) => {
          const Card = section ? "button" : "div";
          return (
            <Card
              className="admin-stat-card"
              key={label}
              type={section ? "button" : undefined}
              onClick={section ? () => onOpenSection(section) : undefined}
            >
              <span className="admin-stat-icon"><Icon size={19} aria-hidden="true" /></span>
              <span className="admin-stat-label">{label}</span>
              <strong>{value}</strong>
            </Card>
          );
        })}
      </div>
      <div className="admin-recent-grid">
        <RecentList
          title="Recent enquiries"
          items={overview.recentEnquiries}
          nameKey="name"
          detailKey="subject"
          emptyMessage="No enquiries received yet."
          onView={() => onOpenSection("enquiries")}
        />
        <RecentList
          title="Recent applications"
          items={overview.recentApplications}
          nameKey="fullName"
          detailKey="status"
          emptyMessage="No applications received yet."
          onView={() => onOpenSection("applications")}
        />
      </div>
    </div>
  );
}

function RecentList({ title, items, nameKey, detailKey, emptyMessage, onView }) {
  return (
    <section className="admin-recent-card">
      <div className="admin-recent-heading">
        <h3>{title}</h3>
        <button type="button" onClick={onView} aria-label={`View ${title.toLowerCase()}`}>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
      {items.length ? (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <span><strong>{item[nameKey]}</strong><small>{item[detailKey] || "General enquiry"}</small></span>
              <time dateTime={item.createdAt}>{formatDate(item.createdAt)}</time>
            </li>
          ))}
        </ul>
      ) : <p className="admin-empty-note">{emptyMessage}</p>}
    </section>
  );
}

function EmptyState({ message }) {
  return (
    <div className="admin-empty-state">
      <RefreshCw size={22} aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}

export default AdminPage;
