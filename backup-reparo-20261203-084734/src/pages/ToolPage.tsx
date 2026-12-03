import React, { Suspense, lazy } from 'react'
import { useParams } from 'react-router-dom'
import { CinematicBackground } from '../components/CinematicBackground'

const ToolComponents: Record<string, React.LazyExoticComponent<React.ComponentType<any>>> = {
  // PDF tools
  'pdf-join': lazy(() => import('../tools/pdf/PdfJoin').then(m => ({ default: m.PdfJoin }))),
  'pdf-split': lazy(() => import('../tools/pdf/PdfSplit').then(m => ({ default: m.PdfSplit }))),
  'pdf-extract': lazy(() => import('../tools/pdf/PdfExtract').then(m => ({ default: m.PdfExtract }))),
  'pdf-rotate': lazy(() => import('../tools/pdf/PdfRotate').then(m => ({ default: m.PdfRotate }))),
  'pdf-delete': lazy(() => import('../tools/pdf/PdfDelete').then(m => ({ default: m.PdfDelete }))),
  'pdf-images': lazy(() => import('../tools/pdf/PdfImages').then(m => ({ default: m.PdfImages }))),
  'pdf-compress': lazy(() => import('../tools/pdf/PdfCompress').then(m => ({ default: m.PdfCompress }))),
  'pdf-reorder': lazy(() => import('../tools/pdf/PdfReorder').then(m => ({ default: m.PdfReorder }))),
  'pdf-pdf': lazy(() => import('../tools/pdf/PdfPdf').then(m => ({ default: m.PdfPdf }))),
  'pdf-watermark': lazy(() => import('../tools/pdf/PdfWatermark').then(m => ({ default: m.PdfWatermark }))),
  'pdf-number': lazy(() => import('../tools/pdf/PdfNumber').then(m => ({ default: m.PdfNumber }))),
  'pdf-view': lazy(() => import('../tools/pdf/PdfView').then(m => ({ default: m.PdfView }))),

  // Image tools
  'image-compress': lazy(() => import('../tools/images/ImageCompress').then(m => ({ default: m.ImageCompress }))),
  'image-resize': lazy(() => import('../tools/images/ImageResize').then(m => ({ default: m.ImageResize }))),
  'image-jpg-png': lazy(() => import('../tools/images/ImageJpgToPng').then(m => ({ default: m.ImageJpgToPng }))),
  'image-png-jpg': lazy(() => import('../tools/images/ImagePngToJpg').then(m => ({ default: m.ImagePngToJpg }))),
  'image-webp': lazy(() => import('../tools/images/ImageToWebp').then(m => ({ default: m.ImageToWebp }))),
  'image-crop': lazy(() => import('../tools/images/ImageCrop').then(m => ({ default: m.ImageCrop }))),
  'image-bg': lazy(() => import('../tools/images/ImageBg').then(m => ({ default: m.ImageBg }))),
  'image-rotate': lazy(() => import('../tools/images/ImageRotate').then(m => ({ default: m.ImageRotate }))),
  'image-mirror': lazy(() => import('../tools/images/ImageMirror').then(m => ({ default: m.ImageMirror }))),
  'image-watermark': lazy(() => import('../tools/images/ImageWatermark').then(m => ({ default: m.ImageWatermark }))),
  'image-brightness': lazy(() => import('../tools/images/ImageBrightness').then(m => ({ default: m.ImageBrightness }))),
  'image-filter': lazy(() => import('../tools/images/ImageFilter').then(m => ({ default: m.ImageFilter }))),
  'image-stickers': lazy(() => import('../tools/images/ImageStickers').then(m => ({ default: m.ImageStickers }))),

  // Text tools
  'text-count': lazy(() => import('../tools/text/TextCounter').then(m => ({ default: m.TextCounter }))),
  'text-uppercase': lazy(() => import('../tools/text/CaseConverter').then(m => ({ default: m.CaseConverter }))),
  'text-lowercase': lazy(() => import('../tools/text/CaseConverter').then(m => ({ default: m.CaseConverter }))),
  'text-duplicate-spaces': lazy(() => import('../tools/text/DuplicateSpacesRemover').then(m => ({ default: m.DuplicateSpacesRemover }))),
  'text-duplicate-lines': lazy(() => import('../tools/text/DuplicateRemover').then(m => ({ default: m.DuplicateRemover }))),
  'text-compare': lazy(() => import('../tools/text/TextComparator').then(m => ({ default: m.TextComparator }))),
  'text-alphabetical': lazy(() => import('../tools/text/AlphabeticalOrganizer').then(m => ({ default: m.AlphabeticalOrganizer }))),
  'text-lorem': lazy(() => import('../tools/text/LoremIpsumGenerator').then(m => ({ default: m.LoremIpsumGenerator }))),
  'text-word-substitute': lazy(() => import('../tools/text/WordSubstitute').then(m => ({ default: m.WordSubstitute }))),

  // Programming tools
  'json-format': lazy(() => import('../tools/programming/JsonFormatter').then(m => ({ default: m.JsonFormatter }))),
  'json-validate': lazy(() => import('../tools/programming/JsonValidator').then(m => ({ default: m.JsonValidator }))),
  'html-format': lazy(() => import('../tools/programming/HtmlFormatter').then(m => ({ default: m.HtmlFormatter }))),
  'css-format': lazy(() => import('../tools/programming/CssFormatter').then(m => ({ default: m.CssFormatter }))),
  'js-format': lazy(() => import('../tools/programming/JsFormatter').then(m => ({ default: m.JsFormatter }))),
  'base64-encode': lazy(() => import('../tools/programming/Base64Encoder').then(m => ({ default: m.Base64Encoder }))),
  'base64-decode': lazy(() => import('../tools/programming/Base64Encoder').then(m => ({ default: m.Base64Encoder }))),
  'uuid-generate': lazy(() => import('../tools/programming/UuidGenerator').then(m => ({ default: m.UuidGenerator }))),
  'hash-generate': lazy(() => import('../tools/programming/HashGenerator').then(m => ({ default: m.HashGenerator }))),
  'url-encode': lazy(() => import('../tools/programming/UrlEncoder').then(m => ({ default: m.UrlEncoder }))),
  'url-decode': lazy(() => import('../tools/programming/UrlEncoder').then(m => ({ default: m.UrlEncoder }))),

  // Generators
  'qr-code': lazy(() => import('../tools/generators/QrCodeGenerator').then(m => ({ default: m.QrCodeGenerator }))),
  'password-generate': lazy(() => import('../tools/generators/PasswordGenerate').then(m => ({ default: m.PasswordGenerate }))),
  'barcode-generate': lazy(() => import('../tools/generators/BarcodeGenerate').then(m => ({ default: m.BarcodeGenerate }))),
  'color-palette': lazy(() => import('../tools/generators/ColorPalette').then(m => ({ default: m.ColorPalette }))),
  'gradient-generate': lazy(() => import('../tools/generators/GradientGenerate').then(m => ({ default: m.GradientGenerate }))),
  'whatsapp-link': lazy(() => import('../tools/generators/WhatsappLink').then(m => ({ default: m.WhatsappLink }))),
  'random-name': lazy(() => import('../tools/generators/RandomNameGenerator').then(m => ({ default: m.RandomNameGenerator }))),
  'random-number': lazy(() => import('../tools/utils/RandomNumberGenerator').then(m => ({ default: m.RandomNumberGenerator }))),

  // Utilities
  'cron': lazy(() => import('../tools/utils/Cronometer').then(m => ({ default: m.Cronometer }))),
  'timer': lazy(() => import('../tools/utils/Timer').then(m => ({ default: m.Timer }))),
  'name-sort': lazy(() => import('../tools/utils/Sorter').then(m => ({ default: m.Sorter }))),
  'number-sort': lazy(() => import('../tools/utils/RandomNumberGenerator').then(m => ({ default: m.RandomNumberGenerator }))),
  'temp-convert': lazy(() => import('../tools/utils/TemperatureConverter').then(m => ({ default: m.TemperatureConverter }))),
  'length-convert': lazy(() => import('../tools/utils/LengthConverter').then(m => ({ default: m.LengthConverter }))),
  'weight-convert': lazy(() => import('../tools/utils/WeightConverter').then(m => ({ default: m.WeightConverter }))),
  'storage-convert': lazy(() => import('../tools/utils/VolumeConverter').then(m => ({ default: m.VolumeConverter }))),
  'speed-convert': lazy(() => import('../tools/utils/SpeedConverter').then(m => ({ default: m.SpeedConverter }))),
  'time-convert': lazy(() => import('../tools/utils/TimeConverter').then(m => ({ default: m.TimeConverter }))),
  'volume-convert': lazy(() => import('../tools/utils/VolumeConverter').then(m => ({ default: m.VolumeConverter }))),

  // Calculators
  'calculator-percentage': lazy(() => import('../tools/calculators/CalculatorPercentage').then(m => ({ default: m.CalculatorPercentage }))),
  'calculator-scientific': lazy(() => import('../tools/calculators/CalculatorScientific').then(m => ({ default: m.CalculatorScientific }))),
  'calculator-bmi': lazy(() => import('../tools/calculators/CalculatorBmi').then(m => ({ default: m.CalculatorBmi }))),
  'calculator-compound-interest': lazy(() => import('../tools/calculators/CalculatorCompoundInterest').then(m => ({ default: m.CalculatorCompoundInterest }))),
  'calculator-loan': lazy(() => import('../tools/calculators/CalculatorLoan').then(m => ({ default: m.CalculatorLoan }))),
  'calculator-tip': lazy(() => import('../tools/calculators/CalculatorTip').then(m => ({ default: m.CalculatorTip }))),
  'calculator-discount': lazy(() => import('../tools/calculators/CalculatorDiscount').then(m => ({ default: m.CalculatorDiscount }))),
  'calculator-age': lazy(() => import('../tools/calculators/CalculatorAge').then(m => ({ default: m.CalculatorAge }))),
  'calculator-date-diff': lazy(() => import('../tools/calculators/CalculatorDateDiff').then(m => ({ default: m.CalculatorDateDiff }))),
  'calculator-retirement': lazy(() => import('../tools/calculators/CalculatorRetirement').then(m => ({ default: m.CalculatorRetirement }))),
  'calculator-mortgage': lazy(() => import('../tools/calculators/CalculatorMortgage').then(m => ({ default: m.CalculatorMortgage }))),
  'calculator-savings': lazy(() => import('../tools/calculators/CalculatorSavings').then(m => ({ default: m.CalculatorSavings }))),
  'calculator-inflation': lazy(() => import('../tools/calculators/CalculatorInflation').then(m => ({ default: m.CalculatorInflation }))),
  'calculator-roi': lazy(() => import('../tools/calculators/CalculatorROI').then(m => ({ default: m.CalculatorROI }))),
  'calculator-break-even': lazy(() => import('../tools/calculators/CalculatorBreakEven').then(m => ({ default: m.CalculatorBreakEven }))),
  'calculator-salary': lazy(() => import('../tools/calculators/CalculatorSalary').then(m => ({ default: m.CalculatorSalary }))),
  'calculator-tax': lazy(() => import('../tools/calculators/CalculatorTax').then(m => ({ default: m.CalculatorTax }))),
  'calculator-area': lazy(() => import('../tools/calculators/CalculatorArea').then(m => ({ default: m.CalculatorArea }))),
  'calculator-volume': lazy(() => import('../tools/calculators/CalculatorVolume').then(m => ({ default: m.CalculatorVolume }))),
  'calculator-gpa': lazy(() => import('../tools/calculators/CalculatorGPA').then(m => ({ default: m.CalculatorGPA }))),
  'calculator-grade': lazy(() => import('../tools/calculators/CalculatorGrade').then(m => ({ default: m.CalculatorGrade }))),
  'calculator-velocity': lazy(() => import('../tools/calculators/CalculatorVelocity').then(m => ({ default: m.CalculatorVelocity }))),
  'calculator-density': lazy(() => import('../tools/calculators/CalculatorDensity').then(m => ({ default: m.CalculatorDensity }))),
  'calculator-force': lazy(() => import('../tools/calculators/CalculatorForce').then(m => ({ default: m.CalculatorForce }))),
  'calculator-energy': lazy(() => import('../tools/calculators/CalculatorEnergy').then(m => ({ default: m.CalculatorEnergy }))),
  'calculator-power': lazy(() => import('../tools/calculators/CalculatorPower').then(m => ({ default: m.CalculatorPower }))),
  'calculator-ohms-law': lazy(() => import('../tools/calculators/CalculatorOhmsLaw').then(m => ({ default: m.CalculatorOhmsLaw }))),
  'calculator-time': lazy(() => import('../tools/calculators/CalculatorTime').then(m => ({ default: m.CalculatorTime }))),
  'calculator-statistics': lazy(() => import('../tools/calculators/CalculatorStatistics').then(m => ({ default: m.CalculatorStatistics }))),
  'calculator-financial': lazy(() => import('../tools/calculators/CalculatorFinancial').then(m => ({ default: m.CalculatorFinancial }))),

  // Additional programming tools
  'signature-generate': lazy(() => import('../tools/programming/SignatureGenerator').then(m => ({ default: m.SignatureGenerator }))),
  'username-generate': lazy(() => import('../tools/programming/UsernameGenerator').then(m => ({ default: m.UsernameGenerator }))),
  'calendar-generate': lazy(() => import('../tools/programming/CalendarGenerator').then(m => ({ default: m.CalendarGenerator }))),
  'favicon-generate': lazy(() => import('../tools/programming/FaviconGenerator').then(m => ({ default: m.FaviconGenerator }))),
  'table-generate': lazy(() => import('../tools/programming/TableGenerator').then(m => ({ default: m.TableGenerator }))),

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