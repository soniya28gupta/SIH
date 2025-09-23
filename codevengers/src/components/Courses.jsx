import React, { useState } from "react";

export default function Courses({ streams = ["Science", "Commerce", "Arts"] }) {
  const [selected, setSelected] = useState(null);

  const handleSelect = (stream) => {
    setSelected(stream);
    console.log(`Selected stream: ${stream}`); // later hook into recommendations
  };

  return (
    <section className="courses text-center my-12">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">
        Educational Roadmapping & Recommendations
      </h2>
      <p className="text-gray-700 mb-6">
        Select your preferred streams and courses below:
      </p>

      <div className="flex justify-center gap-4 flex-wrap">
        {streams.map((stream, idx) => (
          <button
            key={idx}
            onClick={() => handleSelect(stream)}
            className={`px-6 py-2 rounded-lg shadow transition ${
              selected === stream
                ? "bg-blue-700 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
            aria-label={`Select ${stream} stream`}
          >
            {stream}
          </button>
        ))}
      </div>

      {selected && (
        <p className="mt-6 text-green-700 font-semibold">
          ✅ You selected: {selected}
        </p>
      )}
    </section>
  );
}
