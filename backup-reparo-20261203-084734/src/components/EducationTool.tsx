import React from 'react'

type EducationToolProps = {
  title: string
  id: string
}

const EducationTool: React.FC<EducationToolProps> = ({ title, id }) => {
  return (
    <div className="bg-white rounded-xl shadow p-6 transition-shadow duration-300 hover:shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{title}</h2>
        <button
          className="btn btn-primary"
          onClick={() => window.location.href = `/education/${id}`}
        >
          Aprender
        </button>
      </div>
      <div className="text-center text-gray-500 dark:text-gray-400">
        <p>Ferramenta educacional interativa</p>
      </div>
    </div>
  )
}

export default EducationTool