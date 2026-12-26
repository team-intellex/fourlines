// Cut the foreground out of photos with the macOS Vision foreground mask
// (VNGenerateForegroundInstanceMaskRequest, macOS 14+).
//
//   swift cutout.swift <in1> <out1.png> [<in2> <out2.png> ...]
//
// Output keeps the full frame (transparent background, not cropped), so
// postprocess.py can tell which sides the product runs off the photo.
import CoreImage
import Foundation
import ImageIO
import UniformTypeIdentifiers
import Vision

let args = CommandLine.arguments
guard args.count >= 3, args.count % 2 == 1 else {
  print("usage: swift cutout.swift <in> <out.png> [<in> <out.png> ...]")
  exit(1)
}
let context = CIContext()

for i in stride(from: 1, to: args.count, by: 2) {
  let inURL = URL(fileURLWithPath: args[i]), outURL = URL(fileURLWithPath: args[i + 1])
  guard let input = CIImage(contentsOf: inURL) else { print("cannot read \(args[i])"); continue }
  let handler = VNImageRequestHandler(ciImage: input)
  let request = VNGenerateForegroundInstanceMaskRequest()
  do { try handler.perform([request]) } catch { print("error \(args[i]): \(error)"); continue }
  guard let result = request.results?.first, !result.allInstances.isEmpty else {
    print("no foreground found in \(args[i])"); continue
  }
  do {
    let buffer = try result.generateMaskedImage(
      ofInstances: result.allInstances, from: handler, croppedToInstancesExtent: false)
    let masked = CIImage(cvPixelBuffer: buffer)
    let image = context.createCGImage(masked, from: masked.extent)!
    try? FileManager.default.createDirectory(
      at: outURL.deletingLastPathComponent(), withIntermediateDirectories: true)
    let dest = CGImageDestinationCreateWithURL(outURL as CFURL, UTType.png.identifier as CFString, 1, nil)!
    CGImageDestinationAddImage(dest, image, nil)
    CGImageDestinationFinalize(dest)
    print("\(outURL.lastPathComponent): \(result.allInstances.count) instance(s)")
  } catch {
    print("mask error \(args[i]): \(error)")
  }
}
