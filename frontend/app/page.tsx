"use client";

import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const uploadResume = async () => {
    if (!file) {
      alert("Please select a resume");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/upload-resume/",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      console.log("API RESPONSE:", data);

      if (data.success) {
        setResult(JSON.parse(data.analysis));
      } else {
        alert(data.error || "Analysis Failed");
      }
    } catch (error) {
      console.error(error);
      alert("Upload Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">
          Career Intelligence AI
        </h1>

        <p className="text-gray-400 mb-10">
          Upload your resume and analyze it
        </p>

        {/* Upload Section */}
        <div className="bg-zinc-900 p-8 rounded-xl">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="file"
              accept=".pdf"
              onChange={(e) =>
                setFile(e.target.files?.[0] || null)
              }
              className="border border-zinc-700 p-3 rounded-lg flex-1"
            />

            <button
              onClick={uploadResume}
              disabled={loading}
              className={`px-6 py-3 font-bold rounded-lg transition-all ${
                loading
                  ? "bg-gray-600 text-white cursor-not-allowed"
                  : "bg-green-500 text-black hover:bg-green-400"
              }`}
            >
              {loading
                ? "Analyzing Resume..."
                : "Analyze Resume"}
            </button>
          </div>

          {loading && (
            <div className="mt-8 flex flex-col items-center">
              <div className="w-14 h-14 border-4 border-zinc-700 border-t-green-500 rounded-full animate-spin"></div>

              <p className="mt-4 text-green-400 font-semibold">
                Analyzing your resume with AI...
              </p>

              <p className="text-gray-400 text-sm mt-2">
                Please wait a few seconds
              </p>
            </div>
          )}
        </div>

        {/* Results */}
        {result && (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10">
              <div className="bg-zinc-900 p-6 rounded-xl">
                <h3 className="text-sm text-gray-400">
                  Career Score
                </h3>

                <p className="text-4xl font-bold mt-2 text-green-400">
                  {result.career_score}
                </p>
              </div>

              <div className="bg-zinc-900 p-6 rounded-xl">
                <h3 className="text-sm text-gray-400">
                  Skills Match
                </h3>

                <p className="text-4xl font-bold mt-2 text-blue-400">
                  {result.skills_match}%
                </p>
              </div>

              <div className="bg-zinc-900 p-6 rounded-xl">
                <h3 className="text-sm text-gray-400">
                  Missing Skills
                </h3>

                <p className="text-4xl font-bold mt-2 text-yellow-400">
                  {result.missing_skills?.length || 0}
                </p>
              </div>

              <div className="bg-zinc-900 p-6 rounded-xl">
                <h3 className="text-sm text-gray-400">
                  Salary Potential
                </h3>

                <p className="text-2xl font-bold mt-2 text-purple-400">
                  {result.salary_potential}
                </p>
              </div>
            </div>

            {/* Skills */}
            <div className="mt-10 bg-zinc-900 p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-4 text-green-400">
                Skills Found
              </h2>

              <div className="flex flex-wrap gap-3">
                {result.skills?.map(
                  (skill: string, index: number) => (
                    <span
                      key={index}
                      className="bg-green-500/20 text-green-300 px-3 py-2 rounded-lg"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Missing Skills */}
            <div className="mt-10 bg-zinc-900 p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-4 text-yellow-400">
                Missing Skills
              </h2>

              <div className="flex flex-wrap gap-3">
                {result.missing_skills?.map(
                  (skill: string, index: number) => (
                    <span
                      key={index}
                      className="bg-yellow-500/20 text-yellow-300 px-3 py-2 rounded-lg"
                    >
                      {skill}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Roles */}
            <div className="mt-10 bg-zinc-900 p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-4 text-blue-400">
                Recommended Roles
              </h2>

              <div className="flex flex-wrap gap-3">
                {result.roles?.map(
                  (role: string, index: number) => (
                    <span
                      key={index}
                      className="bg-blue-500/20 text-blue-300 px-3 py-2 rounded-lg"
                    >
                      {role}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Advice */}
            <div className="mt-10 bg-zinc-900 p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-4 text-purple-400">
                Career Advice
              </h2>

              <p className="text-gray-300 leading-8 whitespace-pre-wrap">
                {result.career_advice}
              </p>
            </div>
          </>
        )}
      </div>
    </main>
  );
}