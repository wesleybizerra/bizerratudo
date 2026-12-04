import React, { Suspense, lazy } from 'react'
import { useParams } from 'react-router-dom'
import { CinematicBackground } from '../components/CinematicBackground'

const ToolComponents: Record<string, React.LazyExoticComponent<React.ComponentType<object>>> = {
  // PDF tools
  'pdf-join': lazy(() => import('../tools/pdf/PdfJoin')),
  'pdf-split': lazy(() => import('../tools/pdf/PdfSplit')),
  'pdf-extract': lazy(() => import('../tools/pdf/PdfExtract')),
  'pdf-rotate': lazy(() => import('../tools/pdf/PdfRotate')),
  'pdf-delete': lazy(() => import('../tools/pdf/PdfDelete')),
  'pdf-images': lazy(() => import('../tools/pdf/PdfImages')),
  'pdf-compress': lazy(() => import('../tools/pdf/PdfCompress')),
  'pdf-reorder': lazy(() => import('../tools/pdf/PdfReorder')),
  'pdf-pdf': lazy(() => import('../tools/pdf/PdfPdf')),
  'pdf-watermark': lazy(() => import('../tools/pdf/PdfWatermark')),
  'pdf-number': lazy(() => import('../tools/pdf/PdfNumber')),
  'pdf-view': lazy(() => import('../tools/pdf/PdfView')),

  // Image tools
  'image-compress': lazy(() => import('../tools/images/ImageCompress')),
  'image-resize': lazy(() => import('../tools/images/ImageResize')),
  'image-jpg-png': lazy(() => import('../tools/images/ImageJpgToPng')),
  'image-png-jpg': lazy(() => import('../tools/images/ImagePngToJpg')),
  'image-webp': lazy(() => import('../tools/images/ImageToWebp')),
  'image-crop': lazy(() => import('../tools/images/ImageCrop')),
  'image-bg': lazy(() => import('../tools/images/ImageBg')),
  'image-rotate': lazy(() => import('../tools/images/ImageRotate')),
  'image-mirror': lazy(() => import('../tools/images/ImageMirror')),
  'image-watermark': lazy(() => import('../tools/images/ImageWatermark')),
  'image-brightness': lazy(() => import('../tools/images/ImageBrightness')),
  'image-filter': lazy(() => import('../tools/images/ImageFilter')),
  'image-stickers': lazy(() => import('../tools/images/ImageStickers')),

  // Text tools
  'text-count': lazy(() => import('../tools/text/TextCounter')),
  'text-uppercase': lazy(() => import('../tools/text/CaseConverter')),
  'text-lowercase': lazy(() => import('../tools/text/CaseConverter')),
  'text-duplicate-spaces': lazy(() => import('../tools/text/DuplicateSpacesRemover')),
  'text-duplicate-lines': lazy(() => import('../tools/text/DuplicateRemover')),
  'text-compare': lazy(() => import('../tools/text/TextComparator')),
  'text-alphabetical': lazy(() => import('../tools/text/AlphabeticalOrganizer')),
  'text-lorem': lazy(() => import('../tools/text/LoremIpsumGenerator')),
  'text-word-substitute': lazy(() => import('../tools/text/WordSubstitute')),

  // Programming tools
  'json-format': lazy(() => import('../tools/programming/JsonFormatter')),
  'json-validate': lazy(() => import('../tools/programming/JsonValidator')),
  'html-format': lazy(() => import('../tools/programming/HtmlFormatter')),
  'css-format': lazy(() => import('../tools/programming/CssFormatter')),
  'js-format': lazy(() => import('../tools/programming/JsFormatter')),
  'base64-encode': lazy(() => import('../tools/programming/Base64Encoder')),
  'base64-decode': lazy(() => import('../tools/programming/Base64Encoder')),
  'uuid-generate': lazy(() => import('../tools/programming/UuidGenerator')),
  'hash-generate': lazy(() => import('../tools/programming/HashGenerator')),
  'url-encode': lazy(() => import('../tools/programming/UrlEncoder')),
  'url-decode': lazy(() => import('../tools/programming/UrlEncoder')),

  // Generators
  'qr-code': lazy(() => import('../tools/generators/QrCodeGenerator')),
  'password-generate': lazy(() => import('../tools/generators/PasswordGenerate')),
  'barcode-generate': lazy(() => import('../tools/generators/BarcodeGenerate')),
  'color-palette': lazy(() => import('../tools/generators/ColorPalette')),
  'gradient-generate': lazy(() => import('../tools/generators/GradientGenerate')),
  'whatsapp-link': lazy(() => import('../tools/generators/WhatsappLink')),
  'random-name': lazy(() => import('../tools/generators/RandomNameGenerator')),
  'random-number': lazy(() => import('../tools/utils/RandomNumberGenerator')),

  // Utilities
  'cron': lazy(() => import('../tools/utils/Cronometer')),
  'timer': lazy(() => import('../tools/utils/Timer')),
  'name-sort': lazy(() => import('../tools/utils/Sorter')),
  'number-sort': lazy(() => import('../tools/utils/RandomNumberGenerator')),
  'temp-convert': lazy(() => import('../tools/utils/TemperatureConverter')),
  'length-convert': lazy(() => import('../tools/utils/LengthConverter')),
  'weight-convert': lazy(() => import('../tools/utils/WeightConverter')),
  'storage-convert': lazy(() => import('../tools/utils/VolumeConverter')),
  'speed-convert': lazy(() => import('../tools/utils/SpeedConverter')),
  'time-convert': lazy(() => import('../tools/utils/TimeConverter')),
  'volume-convert': lazy(() => import('../tools/utils/VolumeConverter')),

  // Calculators
  'calculator-percentage': lazy(() => import('../tools/calculators/CalculatorPercentage')),
  'calculator-scientific': lazy(() => import('../tools/calculators/CalculatorScientific')),
  'calculator-bmi': lazy(() => import('../tools/calculators/CalculatorBmi')),
  'calculator-compound-interest': lazy(() => import('../tools/calculators/CalculatorCompoundInterest')),
  'calculator-loan': lazy(() => import('../tools/calculators/CalculatorLoan')),
  'calculator-tip': lazy(() => import('../tools/calculators/CalculatorTip')),
  'calculator-discount': lazy(() => import('../tools/calculators/CalculatorDiscount')),
  'calculator-age': lazy(() => import('../tools/calculators/CalculatorAge')),
  'calculator-date-diff': lazy(() => import('../tools/calculators/CalculatorDateDiff')),
  'calculator-retirement': lazy(() => import('../tools/calculators/CalculatorRetirement')),
  'calculator-mortgage': lazy(() => import('../tools/calculators/CalculatorMortgage')),
  'calculator-savings': lazy(() => import('../tools/calculators/CalculatorSavings')),
  'calculator-inflation': lazy(() => import('../tools/calculators/CalculatorInflation')),
  'calculator-roi': lazy(() => import('../tools/calculators/CalculatorROI')),
  'calculator-break-even': lazy(() => import('../tools/calculators/CalculatorBreakEven')),
  'calculator-salary': lazy(() => import('../tools/calculators/CalculatorSalary')),
  'calculator-tax': lazy(() => import('../tools/calculators/CalculatorTax')),
  'calculator-area': lazy(() => import('../tools/calculators/CalculatorArea')),
  'calculator-volume': lazy(() => import('../tools/calculators/CalculatorVolume')),
  'calculator-gpa': lazy(() => import('../tools/calculators/CalculatorGPA')),
  'calculator-grade': lazy(() => import('../tools/calculators/CalculatorGrade')),
  'calculator-velocity': lazy(() => import('../tools/calculators/CalculatorVelocity')),
  'calculator-density': lazy(() => import('../tools/calculators/CalculatorDensity')),
  'calculator-force': lazy(() => import('../tools/calculators/CalculatorForce')),
  'calculator-energy': lazy(() => import('../tools/calculators/CalculatorEnergy')),
  'calculator-power': lazy(() => import('../tools/calculators/CalculatorPower')),
  'calculator-ohms-law': lazy(() => import('../tools/calculators/CalculatorOhmsLaw')),
  'calculator-time': lazy(() => import('../tools/calculators/CalculatorTime')),
  'calculator-statistics': lazy(() => import('../tools/calculators/CalculatorStatistics')),
  'calculator-financial': lazy(() => import('../tools/calculators/CalculatorFinancial')),

  // Additional programming tools
  'signature-generate': lazy(() => import('../tools/programming/SignatureGenerator')),
  'username-generate': lazy(() => import('../tools/programming/UsernameGenerator')),
  'calendar-generate': lazy(() => import('../tools/programming/CalendarGenerator')),
  'favicon-generate': lazy(() => import('../tools/programming/FaviconGenerator')),
  'table-generate': lazy(() => import('../tools/programming/TableGenerator')),

} as const;

const ToolFallback = () => (
  <div className="flex items-center justify-center min-h-[300px]">
    <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-500 border-t-transparent"></div>
  </div>
)

export const ToolPage = () => {
  const { toolId } = useParams<{ toolId: string }>()

  const ToolComponent = ToolComponents[toolId || '']

  if (!ToolComponent) {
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
    <Suspense fallback={<ToolFallback />}>
      <CinematicBackground intensity="medium">
        <ToolComponent />
      </CinematicBackground>
    </Suspense>
  )
}

export default ToolPage