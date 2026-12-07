import UIKit
import React
import React_RCTAppDelegate
import ReactAppDependencyProvider

@main
class AppDelegate: UIResponder, UIApplicationDelegate {
  // React Native's device-info module still reads UIApplicationDelegate.window
  // when the iPad becomes active or changes orientation, even with scenes enabled.
  var window: UIWindow?
  var reactNativeDelegate: ReactNativeDelegate?
  var reactNativeFactory: RCTReactNativeFactory?

  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    // Enable native mouse enter/leave events for icon tooltips.
    RCTSetDispatchW3CPointerEvents(true)
    UIDevice.current.beginGeneratingDeviceOrientationNotifications()
    // UIKit owns automatic rotation. Requesting the same geometry again from
    // every device notification interrupts its in-flight rotation animation.
    let delegate = ReactNativeDelegate()
    let factory = RCTReactNativeFactory(delegate: delegate)
    delegate.dependencyProvider = RCTAppDependencyProvider()

    reactNativeDelegate = delegate
    reactNativeFactory = factory

    return true
  }

  func application(_ application: UIApplication, supportedInterfaceOrientationsFor window: UIWindow?) -> UIInterfaceOrientationMask {
    CraftoonOrientationState.mask
  }

  func application(
    _ application: UIApplication,
    configurationForConnecting connectingSceneSession: UISceneSession,
    options: UIScene.ConnectionOptions
  ) -> UISceneConfiguration {
    let sceneConfig = UISceneConfiguration(name: "Default Configuration", sessionRole: connectingSceneSession.role)
    sceneConfig.delegateClass = SceneDelegate.self
    return sceneConfig
  }
}

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
  var window: UIWindow?

  @available(iOS 27.0, *)
  func supportedInterfaceOrientations(for windowScene: UIWindowScene) -> UIInterfaceOrientationMask {
    CraftoonOrientationState.mask
  }

  @available(iOS 26.0, *)
  func windowScene(_ windowScene: UIWindowScene, didUpdateEffectiveGeometry previousEffectiveGeometry: UIWindowScene.Geometry) {
    guard CraftoonOrientationState.mask != .all,
      previousEffectiveGeometry.interfaceOrientation != windowScene.effectiveGeometry.interfaceOrientation,
      let root = window?.rootViewController else { return }
    CraftoonOrientationState.updateLockPreference(on: root)
  }

  func scene(
    _ scene: UIScene,
    willConnectTo session: UISceneSession,
    options connectionOptions: UIScene.ConnectionOptions
  ) {
    guard let windowScene = scene as? UIWindowScene else { return }

    let appDelegate = UIApplication.shared.delegate as! AppDelegate
    let newWindow = CraftoonInputWindow(windowScene: windowScene)
    self.window = newWindow
    appDelegate.window = newWindow

    guard let factory = appDelegate.reactNativeFactory else { return }

    factory.startReactNative(
      withModuleName: "Craftoon",
      in: newWindow,
      launchOptions: nil
    )
  }
}

// A Pencil contact that restarts just outside the selected panel must belong
// to its canvas from the beginning. UIKit cannot transfer it on re-entry.
class CraftoonInputWindow: UIWindow {
  override func hitTest(_ point: CGPoint, with event: UIEvent?) -> UIView? {
    let normal = super.hitTest(point, with: event)
    guard event?.allTouches?.contains(where: { touch in
      guard touch.type == .pencil, touch.phase == .began else { return false }
      let location = touch.location(in: self)
      return hypot(location.x - point.x, location.y - point.y) < 1
    }) == true,
      rootViewController?.presentedViewController == nil else { return normal }
    return RNPencilKitView.pencilMarginTarget(at: point, in: self, normalTarget: normal, event: event) ?? normal
  }
}

class ReactNativeDelegate: RCTDefaultReactNativeFactoryDelegate {
  override func createRootViewController() -> UIViewController {
    CraftoonRootViewController()
  }
  override func sourceURL(for bridge: RCTBridge) -> URL? {
    self.bundleURL()
  }

  override func bundleURL() -> URL? {
#if DEBUG
    RCTBundleURLProvider.sharedSettings().jsBundleURL(forBundleRoot: "index")
#else
    Bundle.main.url(forResource: "main", withExtension: "jsbundle")
#endif
  }
}

class CraftoonRootViewController: UIViewController {
  // UIApplication's legacy status-bar setters are no-ops with SDK 27.
  // Own this preference natively so every app screen stays immersive.
  override var prefersStatusBarHidden: Bool { true }
  override var preferredStatusBarUpdateAnimation: UIStatusBarAnimation { .none }
  override var supportedInterfaceOrientations: UIInterfaceOrientationMask { CraftoonOrientationState.mask }

  @available(iOS 26.0, *)
  override var prefersInterfaceOrientationLocked: Bool {
    guard let scene = viewIfLoaded?.window?.windowScene else { return false }
    return CraftoonOrientationState.shouldLock(interfaceOrientation: scene.effectiveGeometry.interfaceOrientation)
  }
}


// Editor/reader use one supported orientation. Library and splash use all
// orientations so UIKit can follow the physical iPad again.
enum CraftoonOrientationState {
  static var mask: UIInterfaceOrientationMask = .all
  static var generation = 0
  static func shouldLock(interfaceOrientation: UIInterfaceOrientation) -> Bool {
    guard mask != .all, interfaceOrientation != .unknown else { return false }
    let current = UIInterfaceOrientationMask(rawValue: 1 << interfaceOrientation.rawValue)
    return mask.contains(current)
  }
  static func updateLockPreference(on controller: UIViewController) {
    if #available(iOS 26.0, *) {
      controller.setNeedsUpdateOfPrefersInterfaceOrientationLocked()
    }
  }
  static var physicalMask: UIInterfaceOrientationMask {
    switch UIDevice.current.orientation {
    case .portrait: return .portrait
    case .portraitUpsideDown: return .portraitUpsideDown
    case .landscapeLeft: return .landscapeRight
    case .landscapeRight: return .landscapeLeft
    default: return .all
    }
  }
}
