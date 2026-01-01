import { AiOutlineUser } from "react-icons/ai";

export default function ProfilePage() {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <AiOutlineUser />
      </div>

      <h2>No profile data available</h2>

      <p>
        Your profile details will appear here once you add your information.
      </p>
    </div>
  );
}
