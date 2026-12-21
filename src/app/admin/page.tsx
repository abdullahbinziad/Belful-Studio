import Dashboard from "./Dashboard";
import "./admin.css";
export const metadata = {
  title: "Studio desk · Renoun",
  robots: { index: false, follow: false },
};
export default function Admin() {
  return (
    <div className="desk" data-lenis-prevent>
      <Dashboard />
    </div>
  );
}
