import { useParams } from "react-router-dom";
import Dashboard from "../Dashboard"; // adjust path if needed

function DashboardWrapper(props) {
  const params = useParams();
  return <Dashboard {...props} params={params} />;
}

export default DashboardWrapper;
