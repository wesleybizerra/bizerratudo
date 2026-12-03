import React from 'react'
import { validate } from 'jsonschema'

export const JsonValidator = () => {
  const [jsonInput, setJsonInput] = React.useState('')
  const [schemaInput, setSchemaInput] = React.useState('')
  const [result, setResult] = React.useState('')
  const [error, setError] = React.useState('')

  const validateJson = () => {
    if (!jsonInput || !schemaInput) {
      setResult('')
      setError('')
      return
    }

    try {
      const jsonData = JSON.parse(jsonInput)
      const schema = JSON.parse(schemaInput)
      const valid = validate(jsonData, schema)

      setResult(valid ? 'JSON is valid' : 'JSON is invalid')
      setError('')
    } catch (err) {
      setResult('Error parsing JSON or schema')
      setError(err.message)
    }
  }

  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold mb-4">Validador JSON</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">JSON Input</label>
          <textarea
            value={jsonInput}
            onChange={(e) => {
              setJsonInput(e.target.value)
              setResult('')
              setError('')
            }}
            className="input font-mono text-base h-24 w-full resize-y"
            placeholder="Cole seu JSON aqui..."
          />
        </div>
        <div className="flex">
          <div className="w-1/2">
            <label className="block text-sm font-medium mb-1">Schema Input</label>
            <textarea
              value={schemaInput}
              onChange={(e) => {
                setSchemaInput(e.target.value)
                setResult('')
                setError('')
              }}
              className="input font-mono text-base h-24 w-full resize-y"
              placeholder="Cole o esquema JSON aqui..."
            />
          </div>
          <div className="w-1/2 flex items-center justify-center">
            <button
              onClick={validateJson}
              className="btn-primary w-full"
            >
              Validar
            </button>
          </div>
        </div>
        {error && (
          <div className="mt-2 text-red-600">
            <span className="text-sm">Erro: {error}</span>
          </div>
        )}
        {result && (
          <div className="mt-2 text-green-600">
            <span className="text-sm">Resultado: {result}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default JsonValidator