import React from "react";

const Features = () => {
  return (
    <div className="flex flex-col gap-16 justify-center px-6 py-16 items-center md:flex-row md:items-start max-w-6xl mx-auto">
      <div className="flex flex-col gap-6 text-center md:text-start md:w-1/2">
        <h1 className="text-4xl font-bold text-blue-950">
          What’s different about Manage?
        </h1>
        <p className="text-gray-400 px-6 md:p-0 tracking-wider">
          Manage provides all the functionality your team needs, without the
          complexity. Our software is tailor-made for modern digital product
          teams.
        </p>
      </div>

      <div className="flex flex-col gap-12 text-blue-950 md:w-1/2">
        <div>
          <h2 className="bg-orange-50 mb-4 flex items-center text-sm font-bold tracking-wider gap-6 rounded-l-full md:bg-transparent">
            <span className="rounded-4xl bg-orange-400 px-6 text-white py-1.5 text-lg font-normal tracking-wider">
              01
            </span>
            Track company-wide progress
          </h2>
          <p className="text-gray-400 tracking-wider md:pl-24">
            See how your day-to-day tasks fit into the wider vision. Go from
            tracking progress at the milestone level all the way down to the
            smallest of details. Never lose sight of the bigger picture again.
          </p>
        </div>

        <div>
          <h2 className="bg-orange-50 mb-4 flex items-center text-sm font-bold tracking-wider gap-6 text-blue-950 rounded-l-full md:bg-transparent">
            <span className="rounded-4xl bg-orange-400 px-6 text-white py-1.5 text-lg font-normal tracking-wider">
              02
            </span>
            Advanced built-in reports
          </h2>
          <p className="text-gray-400 tracking-wider md:pl-24">
            Set internal delivery estimates and track progress toward company
            goals. Our customisable dashboard helps you build out the reports
            you need to keep key stakeholders informed.
          </p>
        </div>

        <div>
          <h2 className="bg-orange-50 mb-4 flex items-center text-sm font-bold tracking-wider gap-6 text-blue-950 rounded-l-full md:bg-transparent">
            <span className="rounded-4xl bg-orange-400 px-6 text-white py-1.5 text-lg font-normal tracking-wider">
              03
            </span>
            Everything you need in one place
          </h2>
          <p className="text-gray-400 tracking-wider md:pl-24">
            Stop jumping from one service to another to communicate, store
            files, track tasks and share documents. Manage offers an all-in-one
            team productivity solution.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Features;
