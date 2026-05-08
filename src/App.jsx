import { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [index, setIndex] = useState(1);

  const getData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `https://picsum.photos/v2/list?page=${index}&limit=10`,
      );

      setUserData(response.data);
    } catch (e) {
      setError("Failed to load images. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  let content = "No usedata available.";

  if (loading) content = "Loading...";
  else if (error) content = error;
  else if (userData.length > 0) {
    content = (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 p-5">
        {userData.map((elem) => (
          <div key={elem.id}>
            <img
              src={elem.download_url}
              alt={elem.author}
              className="w-full h-60 object-cover rounded"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen flex flex-col items-center">
      <button
        onClick={getData}
        className="px-4 py-2 bg-green-700 text-white font-semibold rounded m-5"
      >
        Get Gallery Data
      </button>

      {typeof content === "string" ? (
        <div className="p-5">{content}</div>
      ) : (
        content
      )}

      {/* Fixed pagination so content reload/page change se jump na ho */}
      <div className="fixed bottom-4 left-0 right-0 flex justify-center gap-5">
        <button
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
            }
          }}
          className="bg-amber-500 text-sm text-black px-6 py-2 cursor-pointer rounded"
        >
          Pre
        </button>
        <h4 className="self-center">Page {index}</h4>
        <button
          onClick={() => {
            setIndex(index + 1);
          }}
          className="bg-amber-500 text-sm text-black px-6 py-2 cursor-pointer rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
