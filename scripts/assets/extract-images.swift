// Extract the original photos embedded in PDF pages.
//
//   swift extract-images.swift <in.pdf> <out-dir> <pages, e.g. 12,13,15,17>
//
// Writes <out-dir>/p<page>-<XObject name>.jpg (JPEG streams, copied as is) or
// .png (raw RGB streams). Images narrower than 200 px (icons, logos) are
// skipped. The deck nests each page in a form XObject, so forms are walked
// recursively.
//
// The originals are the full, uncropped photos: the deck shows them cropped
// in rounded frames, so cut-outs made from them keep the whole product.
import CoreGraphics
import Foundation
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count >= 4 else {
  print("usage: swift extract-images.swift <in.pdf> <out-dir> <pages>")
  exit(1)
}
guard let doc = CGPDFDocument(URL(fileURLWithPath: args[1]) as CFURL) else {
  print("cannot open \(args[1])"); exit(1)
}
let outDir = args[2]
try? FileManager.default.createDirectory(atPath: outDir, withIntermediateDirectories: true)

func save(_ stream: CGPDFStreamRef, _ dict: CGPDFDictionaryRef, page: Int, name: String) {
  var w: CGPDFInteger = 0, h: CGPDFInteger = 0
  CGPDFDictionaryGetInteger(dict, "Width", &w)
  CGPDFDictionaryGetInteger(dict, "Height", &h)
  if w < 200 { return }
  var format = CGPDFDataFormat.raw
  guard let data = CGPDFStreamCopyData(stream, &format) as Data? else { return }
  let base = "\(outDir)/p\(page)-\(name)"
  if format == .jpegEncoded {
    try? data.write(to: URL(fileURLWithPath: base + ".jpg"))
    print("p\(page)-\(name).jpg \(w)x\(h)")
    return
  }
  if format == .JPEG2000 {
    try? data.write(to: URL(fileURLWithPath: base + ".jp2"))
    print("p\(page)-\(name).jp2 \(w)x\(h)")
    return
  }
  let comps = data.count / (w * h)
  guard comps == 1 || comps == 3 || comps == 4 else {
    print("p\(page)-\(name): unsupported raw layout (\(comps) bytes/px)"); return
  }
  let space = comps == 1 ? CGColorSpaceCreateDeviceGray()
    : comps == 4 ? CGColorSpaceCreateDeviceCMYK() : CGColorSpaceCreateDeviceRGB()
  guard let image = CGImage(
    width: w, height: h, bitsPerComponent: 8, bitsPerPixel: 8 * comps, bytesPerRow: w * comps,
    space: space, bitmapInfo: CGBitmapInfo(rawValue: 0),
    provider: CGDataProvider(data: data as CFData)!, decode: nil,
    shouldInterpolate: false, intent: .defaultIntent)
  else { return }
  let dest = CGImageDestinationCreateWithURL(
    URL(fileURLWithPath: base + ".png") as CFURL, UTType.png.identifier as CFString, 1, nil)!
  CGImageDestinationAddImage(dest, image, nil)
  CGImageDestinationFinalize(dest)
  print("p\(page)-\(name).png \(w)x\(h)")
}

func walk(_ resources: CGPDFDictionaryRef, page: Int, depth: Int) {
  var xobjects: CGPDFDictionaryRef?
  guard CGPDFDictionaryGetDictionary(resources, "XObject", &xobjects), let xo = xobjects else { return }
  CGPDFDictionaryApplyBlock(xo, { key, object, _ in
    var stream: CGPDFStreamRef?
    guard CGPDFObjectGetValue(object, .stream, &stream), let s = stream,
      let dict = CGPDFStreamGetDictionary(s)
    else { return true }
    var subtype: UnsafePointer<CChar>?
    CGPDFDictionaryGetName(dict, "Subtype", &subtype)
    switch subtype.map({ String(cString: $0) }) {
    case "Image":
      save(s, dict, page: page, name: String(cString: key))
    case "Form" where depth < 6:
      var inner: CGPDFDictionaryRef?
      if CGPDFDictionaryGetDictionary(dict, "Resources", &inner), let r = inner {
        walk(r, page: page, depth: depth + 1)
      }
    default:
      break
    }
    return true
  }, nil)
}

for p in args[3].split(separator: ",").compactMap({ Int($0) }) {
  guard let dict = doc.page(at: p)?.dictionary else { continue }
  var resources: CGPDFDictionaryRef?
  if CGPDFDictionaryGetDictionary(dict, "Resources", &resources), let r = resources {
    walk(r, page: p, depth: 0)
  }
}
