import { useEffect, useState } from "react";
import { FaLeaf, FaUsers, FaBoxOpen, FaChartLine } from "react-icons/fa";
import axios from "axios";
import PlantLoading from "../components/PlantLoading"; // your loading component

function Dashboard() {
  const [plants, setPlants] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch plants data from PHP server
  useEffect(() => {
    const fetchPlants = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Adjust URL to match your PHP API location
        const response = await axios.get("http://your-server/api/plants.php");
        
        if (response.data.success) {
          setPlants(response.data.data);
        } else {
          throw new Error(response.data.message || "Failed to fetch plants");
        }
      } catch (err) {
        console.error("Error fetching plants:", err);
        setError(err.message || "Failed to load plants data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPlants();
  }, []);

  // Dynamic stats based on fetched data
  const totalPlants = plants.length;
  const totalEstimatedCount = plants.reduce(
    (sum, plant) => sum + (parseInt(plant.estimated_count) || 0),
    0
  );

  const stats = [
    {
      title: "Total Plants",
      value: totalPlants.toString(),
      icon: FaLeaf,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Estimated Counts",
      value: totalEstimatedCount.toLocaleString(),
      icon: FaUsers,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Active Batches",
      value: "12", // TODO: fetch from backend if needed
      icon: FaBoxOpen,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Growth Rate",
      value: "+8.5%", // TODO: calculate from backend data
      icon: FaChartLine,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-6 border border-gray-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              </div>
              <div
                className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}
              >
                <stat.icon className="text-xl" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Plants */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Recent Plants
        </h2>

        {isLoading ? (
          <div className="py-10 flex justify-center">
            <PlantLoading size="2xl" variant="pulse" text="Loading plants..." />
          </div>
        ) : error ? (
          <div className="py-8 text-center text-red-500">
            <p>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 text-sm text-green-600 hover:underline"
            >
              Retry
            </button>
          </div>
        ) : plants.length === 0 ? (
          <div className="py-8 text-center text-gray-500">
            No plants found. Add your first plant record!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Name
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Variety
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Estimated Count
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                    Date Planted
                  </th>
                </tr>
              </thead>
              <tbody>
                {plants.map((plant) => (
                  <tr
                    key={`plant-${plant.id}`}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {plant.name}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-800">
                      {plant.variety || "-"}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {plant.estimated_count || "0"}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-800 font-medium">
                      {plant.date_planted
                        ? new Date(plant.date_planted).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            }
                          )
                        : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;