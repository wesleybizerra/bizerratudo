import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { CinematicBackground } from '../components/CinematicBackground'

// All tool components
const ToolComponents: Record<string, () => Promise<{ default: React.ComponentType<object> }>> = {
  // PDF tools
  'pdf-join': () => import('../tools/pdf/PdfJoin'),
  'pdf-split': () => import('../tools/pdf/PdfSplit'),
  'pdf-extract': () => import('../tools/pdf/PdfExtract'),
  'pdf-rotate': () => import('../tools/pdf/PdfRotate'),
  'pdf-delete': () => import('../tools/pdf/PdfDelete'),
  'pdf-images': () => import('../tools/pdf/PdfImages'),
  'pdf-compress': () => import('../tools/pdf/PdfCompress'),
  'pdf-reorder': () => import('../tools/pdf/PdfReorder'),
  'pdf-pdf': () => import('../tools/pdf/PdfPdf'),
  'pdf-watermark': () => import('../tools/pdf/PdfWatermark'),
  'pdf-number': () => import('../tools/pdf/PdfNumber'),
  'pdf-view': () => import('../tools/pdf/PdfView'),

  // Image tools
  'image-compress': () => import('../tools/images/ImageCompress'),
  'image-resize': () => import('../tools/images/ImageResize'),
  'image-jpg-png': () => import('../tools/images/ImageJpgToPng'),
  'image-png-jpg': () => import('../tools/images/ImagePngToJpg'),
  'image-webp': () => import('../tools/images/ImageToWebp'),
  'image-crop': () => import('../tools/images/ImageCrop'),
  'image-bg': () => import('../tools/images/ImageBg'),
  'image-rotate': () => import('../tools/images/ImageRotate'),
  'image-mirror': () => import('../tools/images/ImageMirror'),
  'image-watermark': () => import('../tools/images/ImageWatermark'),
  'image-brightness': () => import('../tools/images/ImageBrightness'),
  'image-filter': () => import('../tools/images/ImageFilter'),
  'image-stickers': () => import('../tools/images/ImageStickers'),

  // Text tools
  'text-count': () => import('../tools/text/TextCounter'),
  'text-uppercase': () => import('../tools/text/CaseConverter'),
  'text-lowercase': () => import('../tools/text/CaseConverter'),
  'text-duplicate-spaces': () => import('../tools/text/DuplicateSpacesRemover'),
  'text-duplicate-lines': () => import('../tools/text/DuplicateRemover'),
  'text-compare': () => import('../tools/text/TextComparator'),
  'text-alphabetical': () => import('../tools/text/AlphabeticalOrganizer'),
  'text-lorem': () => import('../tools/text/LoremIpsumGenerator'),
  'text-word-substitute': () => import('../tools/text/WordSubstitute'),

  // Programming tools
  'json-format': () => import('../tools/programming/JsonFormatter'),
  'json-validate': () => import('../tools/programming/JsonValidator'),
  'html-format': () => import('../tools/programming/HtmlFormatter'),
  'css-format': () => import('../tools/programming/CssFormatter'),
  'js-format': () => import('../tools/programming/JsFormatter'),
  'base64-encode': () => import('../tools/programming/Base64Encoder'),
  'base64-decode': () => import('../tools/programming/Base64Encoder'),
  'uuid-generate': () => import('../tools/programming/UuidGenerator'),
  'hash-generate': () => import('../tools/programming/HashGenerator'),
  'url-encode': () => import('../tools/programming/UrlEncoder'),
  'url-decode': () => import('../tools/programming/UrlEncoder'),

  // Generators
  'qr-code': () => import('../tools/generators/QrCodeGenerator'),
  'password-generate': () => import('../tools/generators/PasswordGenerate'),
  'barcode-generate': () => import('../tools/generators/BarcodeGenerate'),
  'color-palette': () => import('../tools/generators/ColorPalette'),
  'gradient-generate': () => import('../tools/generators/GradientGenerate'),
  'whatsapp-link': () => import('../tools/generators/WhatsappLink'),
  'random-name': () => import('../tools/generators/RandomNameGenerator'),
  'random-number': () => import('../tools/utils/RandomNumberGenerator'),

  // Utilities
  'cron': () => import('../tools/utils/Cronometer'),
  'timer': () => import('../tools/utils/Timer'),
  'name-sort': () => import('../tools/utils/Sorter'),
  'number-sort': () => import('../tools/utils/RandomNumberGenerator'),
  'temp-convert': () => import('../tools/utils/TemperatureConverter'),
  'length-convert': () => import('../tools/utils/LengthConverter'),
  'weight-convert': () => import('../tools/utils/WeightConverter'),
  'storage-convert': () => import('../tools/utils/VolumeConverter'),
  'speed-convert': () => import('../tools/utils/SpeedConverter'),
  'time-convert': () => import('../tools/utils/TimeConverter'),
  'volume-convert': () => import('../tools/utils/VolumeConverter'),

  // Calculators
  'calculator-percentage': () => import('../tools/calculators/CalculatorPercentage'),
  'calculator-scientific': () => import('../tools/calculators/CalculatorScientific'),
  'calculator-bmi': () => import('../tools/calculators/CalculatorBmi'),
  'calculator-compound-interest': () => import('../tools/calculators/CalculatorCompoundInterest'),
  'calculator-loan': () => import('../tools/calculators/CalculatorLoan'),
  'calculator-tip': () => import('../tools/calculators/CalculatorTip'),
  'calculator-discount': () => import('../tools/calculators/CalculatorDiscount'),
  'calculator-age': () => import('../tools/calculators/CalculatorAge'),
  'calculator-date-diff': () => import('../tools/calculators/CalculatorDateDiff'),
  'calculator-retirement': () => import('../tools/calculators/CalculatorRetirement'),
  'calculator-mortgage': () => import('../tools/calculators/CalculatorMortgage'),
  'calculator-savings': () => import('../tools/calculators/CalculatorSavings'),
  'calculator-inflation': () => import('../tools/calculators/CalculatorInflation'),
  'calculator-roi': () => import('../tools/calculators/CalculatorROI'),
  'calculator-break-even': () => import('../tools/calculators/CalculatorBreakEven'),
  'calculator-salary': () => import('../tools/calculators/CalculatorSalary'),
  'calculator-tax': () => import('../tools/calculators/CalculatorTax'),
  'calculator-area': () => import('../tools/calculators/CalculatorArea'),
  'calculator-volume': () => import('../tools/calculators/CalculatorVolume'),
  'calculator-gpa': () => import('../tools/calculators/CalculatorGPA'),
  'calculator-grade': () => import('../tools/calculators/CalculatorGrade'),
  'calculator-velocity': () => import('../tools/calculators/CalculatorVelocity'),
  'calculator-density': () => import('../tools/calculators/CalculatorDensity'),
  'calculator-force': () => import('../tools/calculators/CalculatorForce'),
  'calculator-energy': () => import('../tools/calculators/CalculatorEnergy'),
  'calculator-power': () => import('../tools/calculators/CalculatorPower'),
  'calculator-ohms-law': () => import('../tools/calculators/CalculatorOhmsLaw'),
  'calculator-time': () => import('../tools/calculators/CalculatorTime'),
  'calculator-statistics': () => import('../tools/calculators/CalculatorStatistics'),
  'calculator-financial': () => import('../tools/calculators/CalculatorFinancial'),

  // Additional programming tools
  'signature-generate': () => import('../tools/programming/SignatureGenerator'),
  'username-generate': () => import('../tools/programming/UsernameGenerator'),
  'calendar-generate': () => import('../tools/programming/CalendarGenerator'),
  'favicon-generate': () => import('../tools/programming/FaviconGenerator'),
  'table-generate': () => import('../tools/programming/TableGenerator'),
}

export const ToolPage = () => {
  const { toolId } = useParams<{ toolId: string }>()
  const [Component, setComponent] = useState<React.ComponentType<object> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const importFn = ToolComponents[toolId || '']
    if (!importFn) {
      setLoading(false)
      return
    }

    let mounted = true

    setLoading(true)
    setError(null)
    setComponent(null)

    importFn()
      .then((module) => {
        if (mounted) {
          setComponent(() => module.default)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err)
          setLoading(false)
        }
      })

    return () => {
      mounted = false
    }
  }, [toolId])

  if (!Component && !loading && !error) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Ferramenta não encontrada</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          A ferramenta "{toolId}" não está disponível ou não foi implementada.
        </p>
        <a href="/tools" className="btn-primary">
          Voltar às ferramentas
        </a>
      </div>
    )
  }

  return (
    <CinematicBackground intensity="medium">
      {loading && (
        <div className="flex items-center justify-center min-h-[300px]">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent"></div>
        </div>
      )}
      {error && (
        <div className="max-w-4xl mx-auto p-6 text-center text-red-500">
          <h2 className="text-2xl font-bold mb-4">Erro ao carregar ferramenta</h2>
          <p>{error.message}</p>
        </div>
      )}
      {Component && <Component />}
    </CinematicBackground>
  )
}

export default ToolPage