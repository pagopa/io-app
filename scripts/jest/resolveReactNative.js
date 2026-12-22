const resolveReactNative = require("@react-native/jest-preset/jest/resolver.js");

module.exports = (request, options) => {
  // Use the JavaScript implementations for paths that otherwise need Fabric
  // or a Worklets UI runtime, without selecting Reanimated's browser modules.
  const useJavaScriptImplementation =
    /[/\\]node_modules[/\\]react-native-reanimated[/\\]/.test(
      options.basedir
    ) &&
    /^(?:\.\.?\/)+.*\b(?:WorkletEventHandler|css\/component\/AnimatedComponent|initializers|mappers|mutables|updateProps|useAnimatedRef|useAnimatedStyle)$/.test(
      request
    );

  return resolveReactNative(
    request,
    useJavaScriptImplementation
      ? {
          ...options,
          extensions: options.extensions.filter(
            extension => !/^\.(?:android|ios|native)\./.test(extension)
          )
        }
      : options
  );
};
