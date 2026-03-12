import { useState, useRef } from "react";
import { motion } from "framer-motion";
import DashboardLayout from "../components/layout/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import { auth, updateUserProfile } from "../firebase/config";
import {
  updatePassword,
  updateEmail,
  reauthenticateWithCredential,
  EmailAuthProvider
} from "firebase/auth";
import toast from "react-hot-toast";
import {
  User, Mail, Lock, Bell,
  Trash2, Save, Camera,
  Shield, Palette, FileText,
  ChevronRight, Eye, EyeOff
} from "lucide-react";

// ── Section Wrapper ───────────────────────────────────────
function SettingSection({ title, description, icon: Icon, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border border-border rounded-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center gap-3 p-5
        border-b border-border">
        <div className="w-9 h-9 rounded-xl bg-accent/10
          border border-accent/20 flex items-center justify-center">
          <Icon size={16} className="text-accent" />
        </div>
        <div>
          <h3 className="font-syne font-bold text-sm">{title}</h3>
          {description && (
            <p className="text-xs text-muted mt-0.5">{description}</p>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">{children}</div>
    </motion.div>
  );
}

// ── Input Field ───────────────────────────────────────────
function SettingInput({
  label, value, onChange, type = "text",
  placeholder, disabled, hint
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label className="text-xs font-semibold text-muted
        uppercase tracking-wider mb-2 block">
        {label}
      </label>
      <div className="relative">
        <input
          type={isPassword ? (show ? "text" : "password") : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className="w-full bg-surface border border-border
            rounded-xl py-3 px-4 text-sm outline-none
            focus:border-accent transition-colors
            placeholder:text-muted disabled:opacity-50
            disabled:cursor-not-allowed"
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2
              text-muted hover:text-white transition-colors"
          >
            {show ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        )}
      </div>
      {hint && (
        <p className="text-xs text-muted mt-1.5">{hint}</p>
      )}
    </div>
  );
}

// ── Toggle Switch ─────────────────────────────────────────
function Toggle({ label, description, value, onChange }) {
  return (
    <div className="flex items-center justify-between py-3
      border-b border-border last:border-0">
      <div>
        <p className="text-sm font-medium">{label}</p>
        {description && (
          <p className="text-xs text-muted mt-0.5">{description}</p>
        )}
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`relative w-11 h-6 rounded-full transition-colors
          ${value ? "bg-accent" : "bg-border"}`}
      >
        <span className={`absolute top-1 w-4 h-4 rounded-full
          bg-white transition-all shadow-sm
          ${value ? "left-6" : "left-1"}`}
        />
      </button>
    </div>
  );
}

// ── Resume Version Manager ────────────────────────────────
function ResumeVersionManager() {
  const [versions, setVersions] = useState([
    { id: 1, name: "Default", description: "Main resume" },
    { id: 2, name: "Resume v1", description: "General applications" },
    { id: 3, name: "Resume v2", description: "Frontend focused" },
    { id: 4, name: "Resume v3", description: "Full stack roles" },
  ]);
  const [newName, setNewName] = useState("");

  const addVersion = () => {
    if (!newName.trim()) return;
    setVersions([...versions, {
      id: Date.now(),
      name: newName,
      description: ""
    }]);
    setNewName("");
    toast.success("Resume version added!");
  };

  const removeVersion = (id) => {
    if (versions.length <= 1) {
      toast.error("Keep at least one version");
      return;
    }
    setVersions(versions.filter((v) => v.id !== id));
    toast.success("Version removed");
  };

  return (
    <div className="space-y-3">
      {/* Existing versions */}
      {versions.map((v) => (
        <div key={v.id}
          className="flex items-center justify-between
            bg-surface border border-border rounded-xl px-4 py-3">
          <div className="flex items-center gap-3">
            <FileText size={14} className="text-accent" />
            <div>
              <p className="text-sm font-medium">{v.name}</p>
              {v.description && (
                <p className="text-xs text-muted">{v.description}</p>
              )}
            </div>
          </div>
          {v.name !== "Default" && (
            <button
              onClick={() => removeVersion(v.id)}
              className="w-7 h-7 rounded-lg flex items-center
                justify-center text-muted hover:text-accent2
                hover:bg-accent2/10 transition-all"
            >
              <Trash2 size={13} />
            </button>
          )}
        </div>
      ))}

      {/* Add new */}
      <div className="flex gap-2 mt-3">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New version name e.g. Resume v4"
          onKeyDown={(e) => e.key === "Enter" && addVersion()}
          className="flex-1 bg-surface border border-border
            rounded-xl py-2.5 px-4 text-sm outline-none
            focus:border-accent transition-colors
            placeholder:text-muted"
        />
        <button
          onClick={addVersion}
          className="px-4 bg-accent hover:bg-accent/90 text-white
            text-sm font-semibold rounded-xl transition-all"
        >
          Add
        </button>
      </div>
    </div>
  );
}

// ── Main Settings Page ────────────────────────────────────
export default function Settings() {
  const { user, logout } = useAuth();

  // Profile form
  const [profile, setProfile] = useState({
    displayName: user?.displayName || "",
    email: user?.email || "",
  });

  // Password form
  const [passwords, setPasswords] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });

  // Notifications
  const [notifications, setNotifications] = useState({
    followUpReminders: true,
    weeklyReport:      true,
    newJobAlerts:      false,
    applicationUpdates: true,
  });

  // Preferences
  const [preferences, setPreferences] = useState({
    darkMode:       true,
    compactView:    false,
    showSalary:     true,
    autoFollowUp:   true,
  });

  const [profileLoading,  setProfileLoading]  = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const isGoogleUser = user?.providerData?.[0]?.providerId
    === "google.com";
  const isGithubUser = user?.providerData?.[0]?.providerId
    === "github.com";
  const isSocialUser = isGoogleUser || isGithubUser;

  // ── Save Profile ────────────────────────────────────────
  const handleSaveProfile = async () => {
    if (!profile.displayName.trim()) {
      toast.error("Name cannot be empty");
      return;
    }
    setProfileLoading(true);
    try {
      await updateUserProfile(profile.displayName, null);
      toast.success("Profile updated! ✅");
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setProfileLoading(false);
    }
  };

  // ── Save Password ───────────────────────────────────────
  const handleSavePassword = async () => {
    if (!passwords.current || !passwords.newPass) {
      toast.error("Fill in all password fields");
      return;
    }
    if (passwords.newPass !== passwords.confirm) {
      toast.error("New passwords don't match");
      return;
    }
    if (passwords.newPass.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setPasswordLoading(true);
    try {
      const credential = EmailAuthProvider.credential(
        user.email,
        passwords.current
      );
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, passwords.newPass);
      setPasswords({ current: "", newPass: "", confirm: "" });
      toast.success("Password updated! 🔒");
    } catch (err) {
      const msg =
        err.code === "auth/wrong-password"
          ? "Current password is incorrect"
          : "Failed to update password";
      toast.error(msg);
    } finally {
      setPasswordLoading(false);
    }
  };

  // ── Delete Account ──────────────────────────────────────
  const handleDeleteAccount = async () => {
    try {
      await user.delete();
      toast.success("Account deleted");
    } catch {
      toast.error(
        "Please log out and log back in before deleting"
      );
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">

        {/* Header */}
        <div>
          <h2 className="font-syne font-black text-2xl mb-1">
            Settings
          </h2>
          <p className="text-muted text-sm">
            Manage your account and preferences
          </p>
        </div>

        {/* ── Profile Section ── */}
        <SettingSection
          title="Profile"
          description="Update your personal information"
          icon={User}
        >
          <div className="space-y-4">

            {/* Avatar */}
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt="avatar"
                    className="w-16 h-16 rounded-2xl border-2
                      border-border"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl
                    bg-accent/20 border-2 border-accent/30
                    flex items-center justify-center
                    text-accent font-black text-2xl font-syne">
                    {user?.displayName?.[0]?.toUpperCase() || "U"}
                  </div>
                )}
                {isSocialUser && (
                  <div className="absolute -bottom-1 -right-1
                    w-6 h-6 rounded-full bg-card border border-border
                    flex items-center justify-center text-xs">
                    {isGoogleUser ? "G" : ""}
                    {isGithubUser ? "⌥" : ""}
                  </div>
                )}
              </div>
              <div>
                <p className="font-semibold text-sm">
                  {user?.displayName || "User"}
                </p>
                <p className="text-xs text-muted">{user?.email}</p>
                <span className="text-xs bg-accent/10 text-accent
                  border border-accent/20 px-2 py-0.5 rounded-full
                  mt-1 inline-block">
                  {isGoogleUser ? "Google Account" :
                   isGithubUser ? "GitHub Account" :
                   "Email Account"}
                </span>
              </div>
            </div>

            {/* Name */}
            <SettingInput
              label="Display Name"
              value={profile.displayName}
              onChange={(e) =>
                setProfile({ ...profile, displayName: e.target.value })
              }
              placeholder="Your full name"
            />

            {/* Email */}
            <SettingInput
              label="Email Address"
              value={profile.email}
              type="email"
              disabled={true}
              hint={isSocialUser
                ? "Email managed by your social account"
                : "Contact support to change email"
              }
            />

            {/* Save */}
            <button
              onClick={handleSaveProfile}
              disabled={profileLoading}
              className="flex items-center gap-2 bg-accent
                hover:bg-accent/90 text-white font-semibold
                rounded-xl px-5 py-2.5 text-sm transition-all
                disabled:opacity-50 shadow-lg shadow-accent/20"
            >
              {profileLoading ? (
                <div className="w-4 h-4 border-2 border-white/30
                  border-t-white rounded-full animate-spin" />
              ) : (
                <Save size={14} />
              )}
              Save Profile
            </button>
          </div>
        </SettingSection>

        {/* ── Password Section (email users only) ── */}
        {!isSocialUser && (
          <SettingSection
            title="Password"
            description="Update your account password"
            icon={Lock}
          >
            <div className="space-y-4">
              <SettingInput
                label="Current Password"
                type="password"
                value={passwords.current}
                onChange={(e) =>
                  setPasswords({ ...passwords, current: e.target.value })
                }
                placeholder="Enter current password"
              />
              <SettingInput
                label="New Password"
                type="password"
                value={passwords.newPass}
                onChange={(e) =>
                  setPasswords({ ...passwords, newPass: e.target.value })
                }
                placeholder="Enter new password"
                hint="Minimum 6 characters"
              />
              <SettingInput
                label="Confirm New Password"
                type="password"
                value={passwords.confirm}
                onChange={(e) =>
                  setPasswords({ ...passwords, confirm: e.target.value })
                }
                placeholder="Confirm new password"
              />
              <button
                onClick={handleSavePassword}
                disabled={passwordLoading}
                className="flex items-center gap-2 bg-accent
                  hover:bg-accent/90 text-white font-semibold
                  rounded-xl px-5 py-2.5 text-sm transition-all
                  disabled:opacity-50 shadow-lg shadow-accent/20"
              >
                {passwordLoading ? (
                  <div className="w-4 h-4 border-2 border-white/30
                    border-t-white rounded-full animate-spin" />
                ) : (
                  <Lock size={14} />
                )}
                Update Password
              </button>
            </div>
          </SettingSection>
        )}

        {/* ── Notifications Section ── */}
        <SettingSection
          title="Notifications"
          description="Choose what updates you receive"
          icon={Bell}
        >
          <div>
            <Toggle
              label="Follow-up Reminders"
              description="Get reminded when follow-ups are due"
              value={notifications.followUpReminders}
              onChange={(v) =>
                setNotifications({
                  ...notifications,
                  followUpReminders: v
                })
              }
            />
            <Toggle
              label="Weekly Job Search Report"
              description="Summary of your progress every Monday"
              value={notifications.weeklyReport}
              onChange={(v) =>
                setNotifications({
                  ...notifications,
                  weeklyReport: v
                })
              }
            />
            <Toggle
              label="New Job Alerts"
              description="Notify when new matching jobs are found"
              value={notifications.newJobAlerts}
              onChange={(v) =>
                setNotifications({
                  ...notifications,
                  newJobAlerts: v
                })
              }
            />
            <Toggle
              label="Application Updates"
              description="Alerts when application stage changes"
              value={notifications.applicationUpdates}
              onChange={(v) =>
                setNotifications({
                  ...notifications,
                  applicationUpdates: v
                })
              }
            />
          </div>
          <button
            onClick={() => toast.success("Notification preferences saved!")}
            className="flex items-center gap-2 bg-accent mt-4
              hover:bg-accent/90 text-white font-semibold
              rounded-xl px-5 py-2.5 text-sm transition-all
              shadow-lg shadow-accent/20"
          >
            <Save size={14} />
            Save Preferences
          </button>
        </SettingSection>

        {/* ── App Preferences ── */}
        <SettingSection
          title="Preferences"
          description="Customize your ApplyIQ experience"
          icon={Palette}
        >
          <div>
            <Toggle
              label="Dark Mode"
              description="Use dark theme (recommended)"
              value={preferences.darkMode}
              onChange={(v) =>
                setPreferences({ ...preferences, darkMode: v })
              }
            />
            <Toggle
              label="Compact Card View"
              description="Show smaller job cards on board"
              value={preferences.compactView}
              onChange={(v) =>
                setPreferences({ ...preferences, compactView: v })
              }
            />
            <Toggle
              label="Show Salary on Cards"
              description="Display salary info on Kanban cards"
              value={preferences.showSalary}
              onChange={(v) =>
                setPreferences({ ...preferences, showSalary: v })
              }
            />
            <Toggle
              label="Auto Follow-up Suggestions"
              description="Suggest follow-ups after 7 days"
              value={preferences.autoFollowUp}
              onChange={(v) =>
                setPreferences({ ...preferences, autoFollowUp: v })
              }
            />
          </div>
        </SettingSection>

        {/* ── Resume Versions ── */}
        <SettingSection
          title="Resume Versions"
          description="Manage your resume version labels"
          icon={FileText}
        >
          <ResumeVersionManager />
        </SettingSection>

        {/* ── Account Info ── */}
        <SettingSection
          title="Account"
          description="Your account details"
          icon={Shield}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between
              bg-surface border border-border rounded-xl px-4 py-3">
              <div>
                <p className="text-xs text-muted">User ID</p>
                <p className="text-sm font-mono text-muted
                  truncate max-w-xs">
                  {user?.uid}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between
              bg-surface border border-border rounded-xl px-4 py-3">
              <div>
                <p className="text-xs text-muted">Account Created</p>
                <p className="text-sm font-medium">
                  {user?.metadata?.creationTime
                    ? new Date(user.metadata.creationTime)
                        .toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric"
                        })
                    : "Unknown"
                  }
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between
              bg-surface border border-border rounded-xl px-4 py-3">
              <div>
                <p className="text-xs text-muted">Last Sign In</p>
                <p className="text-sm font-medium">
                  {user?.metadata?.lastSignInTime
                    ? new Date(user.metadata.lastSignInTime)
                        .toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric"
                        })
                    : "Unknown"
                  }
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between
              bg-surface border border-border rounded-xl px-4 py-3">
              <div>
                <p className="text-xs text-muted">Current Plan</p>
                <p className="text-sm font-semibold text-accent3">
                  Free Plan
                </p>
              </div>
              <button className="text-xs text-accent font-semibold
                hover:underline flex items-center gap-1">
                Upgrade <ChevronRight size={12} />
              </button>
            </div>
          </div>
        </SettingSection>

        {/* ── Danger Zone ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-accent2/5 border border-accent2/20
            rounded-2xl overflow-hidden"
        >
          <div className="flex items-center gap-3 p-5
            border-b border-accent2/20">
            <div className="w-9 h-9 rounded-xl bg-accent2/10
              border border-accent2/20 flex items-center
              justify-center">
              <Trash2 size={16} className="text-accent2" />
            </div>
            <div>
              <h3 className="font-syne font-bold text-sm
                text-accent2">
                Danger Zone
              </h3>
              <p className="text-xs text-muted mt-0.5">
                Irreversible actions
              </p>
            </div>
          </div>

          <div className="p-5 space-y-4">
            {/* Logout */}
            <div className="flex items-center justify-between
              bg-surface border border-border rounded-xl px-4 py-3">
              <div>
                <p className="text-sm font-medium">Sign Out</p>
                <p className="text-xs text-muted">
                  Log out of your account
                </p>
              </div>
              <button
                onClick={async () => {
                  await logout();
                  toast.success("Logged out!");
                }}
                className="text-sm font-semibold px-4 py-2
                  border border-border rounded-xl text-muted
                  hover:text-white hover:border-accent/40
                  transition-all"
              >
                Sign Out
              </button>
            </div>

            {/* Delete Account */}
            <div className="flex items-center justify-between
              bg-surface border border-accent2/20 rounded-xl
              px-4 py-3">
              <div>
                <p className="text-sm font-medium text-accent2">
                  Delete Account
                </p>
                <p className="text-xs text-muted">
                  Permanently delete all your data
                </p>
              </div>
              {!showDeleteConfirm ? (
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="text-sm font-semibold px-4 py-2
                    bg-accent2/10 border border-accent2/30
                    text-accent2 rounded-xl hover:bg-accent2/20
                    transition-all"
                >
                  Delete
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="text-xs font-semibold px-3 py-2
                      border border-border rounded-xl text-muted
                      hover:text-white transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDeleteAccount}
                    className="text-xs font-semibold px-3 py-2
                      bg-accent2 text-white rounded-xl
                      hover:bg-accent2/90 transition-all"
                  >
                    Confirm Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Bottom padding */}
        <div className="h-6" />

      </div>
    </DashboardLayout>
  );
}
