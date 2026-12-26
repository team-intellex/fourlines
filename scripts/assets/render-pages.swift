// Render PDF pages to PNG with CoreGraphics (no poppler needed on macOS).
//
//   swift render-pages.swift <in.pdf> <out-dir> <pages, e.g. 11,12,13> [scale=2]
//
// Writes <out-dir>/p<N>.png. The company deck is 1024x576 pt, so scale 4
// gives 4096 px wide pages.
import CoreGraphics
import Foundation
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count >= 4 else {
  print("usage: swift render-pages.swift <in.pdf> <out-dir> <pages> [scale]")
  exit(1)
}
guard let doc = CGPDFDocument(URL(fileURLWithPath: args[1]) as CFURL) else {
  print("cannot open \(args[1])"); exit(1)
}
let outDir = args[2]
let pages = args[3].split(separator: ",").compactMap { Int($0) }
let scale = CGFloat(args.count > 4 ? Double(args[4]) ?? 2 : 2)
try? FileManager.default.createDirectory(atPath: outDir, withIntermediateDirectories: true)

for p in pages {
  guard let page = doc.page(at: p) else { print("no page \(p)"); continue }
  let box = page.getBoxRect(.mediaBox)
  let w = Int(box.width * scale), h = Int(box.height * scale)
  let ctx = CGContext(
    data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0,
    space: CGColorSpaceCreateDeviceRGB(),
    bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
  ctx.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1))
  ctx.fill(CGRect(x: 0, y: 0, width: w, height: h))
  ctx.scaleBy(x: scale, y: scale)
  ctx.drawPDFPage(page)
  let url = URL(fileURLWithPath: "\(outDir)/p\(p).png")
  let dest = CGImageDestinationCreateWithURL(url as CFURL, UTType.png.identifier as CFString, 1, nil)!
  CGImageDestinationAddImage(dest, ctx.makeImage()!, nil)
  CGImageDestinationFinalize(dest)
  print("p\(p).png \(w)x\(h)")
}
