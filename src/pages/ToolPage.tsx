import React, { Suspense, lazy } from 'react'
import { useParams } from 'react-router-dom'
import { CinematicBackground } from '../components/CinematicBackground'

// Helper for lazy loading named exports - Vite creates default export at runtime
const lazyImport = (factory: () => Promise<any>) =>
  lazy(factory as () => Promise<{ default: React.ComponentType<any> }>);

const ToolComponents: Record<string, React.LazyExoticComponent<React.ComponentType<any>>> = {
  // PDF tools
  'pdf-join': lazyImport(() => import('../tools/pdf/PdfJoin')),
  'pdf-split': lazyImport(() => import('../tools/pdf/PdfSplit')),
  'pdf-extract': lazyImport(() => import('../tools/pdf/PdfExtract')),
  'pdf-rotate': lazyImport(() => import('../tools/pdf/PdfRotate')),
  'pdf-delete': lazyImport(() => import('../tools/pdf/PdfDelete')),
  'pdf-images': lazyImport(() => import('../tools/pdf/PdfImages')),
  'pdf-compress': lazyImport(() => import('../tools/pdf/PdfCompress')),
  'pdf-reorder': lazyImport(() => import('../tools/pdf/PdfReorder')),
  'pdf-pdf': lazyImport(() => import('../tools/pdf/PdfPdf')),
  'pdf-watermark': lazyImport(() => import('../tools/pdf/PdfWatermark')),
  'pdf-number': lazyImport(() => import('../tools/pdf/PdfNumber')),
  'pdf-view': lazyImport(() => import('../tools/pdf/PdfView')),

  // Image tools
  'image-compress': lazyImport(() => import('../tools/images/ImageCompress')),
  'image-resize': lazyImport(() => import('../tools/images/ImageResize')),
  'image-jpg-png': lazyImport(() => import('../tools/images/ImageJpgToPng')),
  'image-png-jpg': lazyImport(() => import('../tools/images/ImagePngToJpg')),
  'image-webp': lazyImport(() => import('../tools/images/ImageToWebp')),
  'image-crop': lazyImport(() => import('../tools/images/ImageCrop')),
  'image-bg': lazyImport(() => import('../tools/images/ImageBg')),
  'image-rotate': lazyImport(() => import('../tools/images/ImageRotate')),
  'image-mirror': lazyImport(() => import('../tools/images/ImageMirror')),
  'image-watermark': lazyImport(() => import('../tools/images/ImageWatermark')),
  'image-brightness': lazyImport(() => import('../tools/images/ImageBrightness')),
  'image-filter': lazyImport(() => import('../tools/images/ImageFilter')),
  'image-stickers': lazyImport(() => import('../tools/images/ImageStickers')),

  // Text tools
  'text-count': lazyImport(() => import('../tools/text/TextCounter')),
  'text-uppercase': lazyImport(() => import('../tools/text/CaseConverter')),
  'text-lowercase': lazyImport(() => import('../tools/text/CaseConverter')),
  'text-duplicate-spaces': lazyImport(() => import('../tools/text/DuplicateSpacesRemover')),
  'text-duplicate-lines': lazyImport(() => import('../tools/text/DuplicateRemover')),
  'text-compare': lazyImport(() => import('../tools/text/TextComparator')),
  'text-alphabetical': lazyImport(() => import('../tools/text/AlphabeticalOrganizer')),
  'text-lorem': lazyImport(() => import('../tools/text/LoremIpsumGenerator')),
  'text-word-substitute': lazyImport(() => import('../tools/text/WordSubstitute')),

  // Programming tools
  'json-format': lazyImport(() => import('../tools/programming/JsonFormatter')),
  'json-validate': lazyImport(() => import('../tools/programming/JsonValidator')),
  'html-format': lazyImport(() => import('../tools/programming/HtmlFormatter')),
  'css-format': lazyImport(() => import('../tools/programming/CssFormatter')),
  'js-format': lazyImport(() => import('../tools/programming/JsFormatter')),
  'base64-encode': lazyImport(() => import('../tools/programming/Base64Encoder')),
  'base64-decode': lazyImport(() => import('../tools/programming/Base64Encoder')),
  'uuid-generate': lazyImport(() => import('../tools/programming/UuidGenerator')),
  'hash-generate': lazyImport(() => import('../tools/programming/HashGenerator')),
  'url-encode': lazyImport(() => import('../tools/programming/UrlEncoder')),
  'url-decode': lazyImport(() => import('../tools/programming/UrlEncoder')),

  // Generators
  'qr-code': lazyImport(() => import('../tools/generators/QrCodeGenerator')),
  'password-generate': lazyImport(() => import('../tools/generators/PasswordGenerate')),
  'barcode-generate': lazyImport(() => import('../tools/generators/BarcodeGenerate')),
  'color-palette': lazyImport(() => import('../tools/generators/ColorPalette')),
  'gradient-generate': lazyImport(() => import('../tools/generators/GradientGenerate')),
  'whatsapp-link': lazyImport(() => import('../tools/generators/WhatsappLink')),
  'random-name': lazyImport(() => import('../tools/generators/RandomNameGenerator')),
  'random-number': lazyImport(() => import('../tools/utils/RandomNumberGenerator')),

  // Utilities
  'cron': lazyImport(() => import('../tools/utils/Cronometer')),
  'timer': lazyImport(() => import('../tools/utils/Timer')),
  'name-sort': lazyImport(() => import('../tools/utils/Sorter')),
  'number-sort': lazyImport(() => import('../tools/utils/RandomNumberGenerator')),
  'temp-convert': lazyImport(() => import('../tools/utils/TemperatureConverter')),
  'length-convert': lazyImport(() => import('../tools/utils/LengthConverter')),
  'weight-convert': lazyImport(() => import('../tools/utils/WeightConverter')),
  'storage-convert': lazyImport(() => import('../tools/utils/VolumeConverter')),
  'speed-convert': lazyImport(() => import('../tools/utils/SpeedConverter')),
  'time-convert': lazyImport(() => import('../tools/utils/TimeConverter')),
  'volume-convert': lazyImport(() => import('../tools/utils/VolumeConverter')),

  // Calculators
  'calculator-percentage': lazyImport(() => import('../tools/calculators/CalculatorPercentage')),
  'calculator-scientific': lazyImport(() => import('../tools/calculators/CalculatorScientific')),
  'calculator-bmi': lazyImport(() => import('../tools/calculators/CalculatorBmi')),
  'calculator-compound-interest': lazyImport(() => import('../tools/calculators/CalculatorCompoundInterest')),
  'calculator-loan': lazyImport(() => import('../tools/calculators/CalculatorLoan')),
  'calculator-tip': lazyImport(() => import('../tools/calculators/CalculatorTip')),
  'calculator-discount': lazyImport(() => import('../tools/calculators/CalculatorDiscount')),
  'calculator-age': lazyImport(() => import('../tools/calculators/CalculatorAge')),
  'calculator-date-diff': lazyImport(() => import('../tools/calculators/CalculatorDateDiff')),
  'calculator-retirement': lazyImport(() => import('../tools/calculators/CalculatorRetirement')),
  'calculator-mortgage': lazyImport(() => import('../tools/calculators/CalculatorMortgage')),
  'calculator-savings': lazyImport(() => import('../tools/calculators/CalculatorSavings')),
  'calculator-inflation': lazyImport(() => import('../tools/calculators/CalculatorInflation')),
  'calculator-roi': lazyImport(() => import('../tools/calculators/CalculatorROI')),
  'calculator-break-even': lazyImport(() => import('../tools/calculators/CalculatorBreakEven')),
  'calculator-salary': lazyImport(() => import('../tools/calculators/CalculatorSalary')),
  'calculator-tax': lazyImport(() => import('../tools/calculators/CalculatorTax')),
  'calculator-area': lazyImport(() => import('../tools/calculators/CalculatorArea')),
  'calculator-volume': lazyImport(() => import('../tools/calculators/CalculatorVolume')),
  'calculator-gpa': lazyImport(() => import('../tools/calculators/CalculatorGPA')),
  'calculator-grade': lazyImport(() => import('../tools/calculators/CalculatorGrade')),
  'calculator-velocity': lazyImport(() => import('../tools/calculators/CalculatorVelocity')),
  'calculator-density': lazyImport(() => import('../tools/calculators/CalculatorDensity')),
  'calculator-force': lazyImport(() => import('../tools/calculators/CalculatorForce')),
  'calculator-energy': lazyImport(() => import('../tools/calculators/CalculatorEnergy')),
  'calculator-power': lazyImport(() => import('../tools/calculators/CalculatorPower')),
  'calculator-ohms-law': lazyImport(() => import('../tools/calculators/CalculatorOhmsLaw')),
  'calculator-time': lazyImport(() => import('../tools/calculators/CalculatorTime')),
  'calculator-statistics': lazyImport(() => import('../tools/calculators/CalculatorStatistics')),
  'calculator-financial': lazyImport(() => import('../tools/calculators/CalculatorFinancial')),

  // Additional programming tools
  'signature-generate': lazyImport(() => import('../tools/programming/SignatureGenerator')),
  'username-generate': lazyImport(() => import('../tools/programming/UsernameGenerator')),
  'calendar-generate': lazyImport(() => import('../tools/programming/CalendarGenerator')),
  'favicon-generate': lazyImport(() => import('../tools/programming/FaviconGenerator')),
  'table-generate': lazyImport(() => import('../tools/programming/TableGenerator')),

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