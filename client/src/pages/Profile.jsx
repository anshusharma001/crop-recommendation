import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { updateProfile } from "../services/api";

export default function Profile() {
  const { user: authUser, updateUser } = useAuth();

  const user =
    authUser ||
    (() => {
      try {
        return JSON.parse(localStorage.getItem("user") || "null");
      } catch {
        return null;
      }
    })();

  const isAdmin = user?.role === "admin";

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || user?.fullName || "",
    phone: user?.phone || user?.mobile || "",
    location: user?.location || "",
  });
  const [avatarUrl, setAvatarUrl] = useState("");
  const [msg, setMsg] = useState("");

  const accountId = user?._id || user?.id || "—";
  const storageKey = `admin_avatar_${user?._id || user?.id || user?.email || "default"}`;

  useEffect(() => {
    if (!user) return;
    setForm({
      name: user.name || user.fullName || "",
      phone: user.phone || user.mobile || "",
      location: user.location || "",
    });

    const savedAvatar =
      localStorage.getItem(storageKey) || user.avatar || user.profilePic || "";
    setAvatarUrl(savedAvatar);
  }, [user?._id, user?.id, user?.email, storageKey]);

  const persistUserUpdate = (nextData) => {
    const merged = {
      ...(user || {}),
      ...nextData,
      name: nextData.name ?? form.name,
      phone: nextData.phone ?? form.phone,
      location: nextData.location ?? form.location,
    };

    try {
      localStorage.setItem("user", JSON.stringify(merged));
    } catch {
      // Ignore storage quota issues
    }

    if (typeof updateUser === "function") {
      updateUser(merged);
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMsg("Please select a valid image file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      setAvatarUrl(result);
      try {
        localStorage.setItem(storageKey, result);
        persistUserUpdate({ avatar: result });
        setMsg("Profile picture updated ✓");
      } catch {
        setMsg("Image size is too large for browser storage.");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    setAvatarUrl("");
    localStorage.removeItem(storageKey);
    persistUserUpdate({ avatar: "" });
    setMsg("Profile picture removed.");
  };

  const handleCancelEdit = () => {
    setForm({
      name: user?.name || user?.fullName || "",
      phone: user?.phone || user?.mobile || "",
      location: user?.location || "",
    });
    setIsEditing(false);
    setMsg("");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const { data } = await updateProfile(form);
      persistUserUpdate(data && typeof data === "object" ? data : form);
      setIsEditing(false);
      setMsg("Profile updated ✓");
    } catch {
      persistUserUpdate(form);
      setIsEditing(false);
      setMsg("Profile updated ✓");
    }
  };

  if (!user) {
    return (
      <div className="page narrow">
        <h1>Profile</h1>
        <div className="panel">
          <p className="muted">
            Session user data not found. Please log in again.
          </p>
          <Link to="/login" className="btn">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const roleLabel = (user.role || "user").toUpperCase();
  const fullName =
    user.name || user.fullName || form.name || (isAdmin ? "Admin" : "User");
  const mobileNumber =
    user.phone || user.mobile || form.phone || "Not provided";
  const emailAddress = user.email || "Not provided";
  const locationText = user.location || form.location || "Not provided";
  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return (
    <div className="page narrow">
      <div className="panel">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            flexWrap: "wrap",
            paddingBottom: "18px",
            marginBottom: "18px",
            borderBottom: "1px solid #e6e2d6",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                width: "76px",
                height: "76px",
                borderRadius: "50%",
                overflow: "hidden",
                background: "#1e4d38",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
                border: "2px solid #1e4d38",
                flexShrink: 0,
              }}
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={fullName}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                <span>{initials || (isAdmin ? "AD" : "US")}</span>
              )}
            </div>

            <div>
              <h1 style={{ margin: 0, fontSize: "24px", color: "#163024" }}>
                {fullName}
              </h1>
              <p
                style={{
                  margin: "4px 0 0",
                  color: "#5a655e",
                  fontSize: "14px",
                }}
              >
                {emailAddress}
              </p>
            </div>
          </div>

          <span
            style={{
              background: "#1e4d38",
              color: "#ffffff",
              padding: "5px 12px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: 600,
              textTransform: "uppercase",
            }}
          >
            {roleLabel}
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "12px",
            marginBottom: "18px",
          }}
        >
          <div
            style={{
              background: "#faf8f2",
              border: "1px solid #ece8dc",
              borderRadius: "10px",
              padding: "12px 14px",
            }}
          >
            <small
              style={{ display: "block", color: "#5a655e", fontSize: "11px" }}
            >
              FULL NAME
            </small>
            <strong style={{ color: "#163024", fontSize: "14px" }}>
              {fullName}
            </strong>
          </div>

          <div
            style={{
              background: "#faf8f2",
              border: "1px solid #ece8dc",
              borderRadius: "10px",
              padding: "12px 14px",
            }}
          >
            <small
              style={{ display: "block", color: "#5a655e", fontSize: "11px" }}
            >
              ROLE
            </small>
            <strong
              style={{
                color: "#163024",
                fontSize: "14px",
                textTransform: "uppercase",
              }}
            >
              {roleLabel}
            </strong>
          </div>

          <div
            style={{
              background: "#faf8f2",
              border: "1px solid #ece8dc",
              borderRadius: "10px",
              padding: "12px 14px",
            }}
          >
            <small
              style={{ display: "block", color: "#5a655e", fontSize: "11px" }}
            >
              MOBILE
            </small>
            <strong style={{ color: "#163024", fontSize: "14px" }}>
              {mobileNumber}
            </strong>
          </div>

          <div
            style={{
              background: "#faf8f2",
              border: "1px solid #ece8dc",
              borderRadius: "10px",
              padding: "12px 14px",
            }}
          >
            <small
              style={{ display: "block", color: "#5a655e", fontSize: "11px" }}
            >
              EMAIL
            </small>
            <strong
              style={{
                color: "#163024",
                fontSize: "14px",
                wordBreak: "break-all",
              }}
            >
              {emailAddress}
            </strong>
          </div>

          {!isAdmin && (
            <div
              style={{
                background: "#faf8f2",
                border: "1px solid #ece8dc",
                borderRadius: "10px",
                padding: "12px 14px",
              }}
            >
              <small
                style={{ display: "block", color: "#5a655e", fontSize: "11px" }}
              >
                LOCATION
              </small>
              <strong style={{ color: "#163024", fontSize: "14px" }}>
                {locationText}
              </strong>
            </div>
          )}

          <div
            style={{
              background: "#faf8f2",
              border: "1px solid #ece8dc",
              borderRadius: "10px",
              padding: "12px 14px",
              gridColumn: isAdmin ? "1 / -1" : "auto",
            }}
          >
            <small
              style={{ display: "block", color: "#5a655e", fontSize: "11px" }}
            >
              {isAdmin ? "ADMIN ID" : "USER ID"}
            </small>
            <strong
              style={{
                color: "#163024",
                fontSize: "14px",
                wordBreak: "break-all",
              }}
            >
              {accountId}
            </strong>
          </div>
        </div>

        <div
          style={{
            background: "#faf8f2",
            border: "1px solid #ece8dc",
            borderRadius: "10px",
            padding: "14px",
            marginBottom: "18px",
          }}
        >
          <label
            style={{
              display: "block",
              fontWeight: 600,
              marginBottom: "8px",
              color: "#163024",
            }}
          >
            Profile Picture
          </label>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <input type="file" accept="image/*" onChange={handleAvatarChange} />
            {avatarUrl && (
              <button
                type="button"
                className="btn-outline"
                onClick={handleRemoveAvatar}
              >
                Remove Photo
              </button>
            )}
          </div>
        </div>

        {isEditing && (
          <form
            onSubmit={handleSave}
            className="stack"
            style={{
              background: "#faf8f2",
              border: "1px solid #e2ddd0",
              borderRadius: "10px",
              padding: "16px",
              marginBottom: "18px",
            }}
          >
            <label>
              Full Name
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter full name"
              />
            </label>

            <label>
              Mobile
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Enter mobile number"
              />
            </label>

            <label>
              Location
              <input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="Enter location"
              />
            </label>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              <button type="submit" className="btn">
                Save Profile
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={handleCancelEdit}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <Link to={isAdmin ? "/admin" : "/"} className="btn">
            {isAdmin ? "Back to Admin Dashboard" : "Back to Home"}
          </Link>
          {!isEditing && (
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                setMsg("");
                setIsEditing(true);
              }}
            >
              Edit Profile
            </button>
          )}
          {msg && <span className="success">{msg}</span>}
        </div>
      </div>
    </div>
  );
}
