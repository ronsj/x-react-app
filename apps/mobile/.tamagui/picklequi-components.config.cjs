var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// ../../packages/ui/src/index.ts
var src_exports = {};
__export(src_exports, {
  Collapsible: () => Collapsible,
  ExploreScreen: () => ExploreScreen,
  HomeScreen: () => HomeScreen
});
module.exports = __toCommonJS(src_exports);

// ../../packages/ui/src/components/collapsible.tsx
var import_react7 = require("react");

// ../../node_modules/@tamagui/animate-presence/dist/esm/AnimatePresence.mjs
var import_react4 = require("react");

// ../../node_modules/@tamagui/use-constant/dist/esm/index.mjs
var React = __toESM(require("react"), 1);
function useConstant(fn) {
  if (typeof document === "undefined") {
    return React.useMemo(() => fn(), []);
  }
  const ref = React.useRef(void 0);
  if (!ref.current) {
    ref.current = {
      v: fn()
    };
  }
  return ref.current.v;
}
__name(useConstant, "useConstant");

// ../../node_modules/@tamagui/use-force-update/dist/esm/index.mjs
var import_react = __toESM(require("react"), 1);
var isServerSide = typeof window === "undefined";
var idFn = /* @__PURE__ */ __name(() => {
}, "idFn");
function useForceUpdate() {
  return isServerSide ? idFn : import_react.default.useReducer((x) => Math.random(), 0)[1];
}
__name(useForceUpdate, "useForceUpdate");

// ../../node_modules/@tamagui/animate-presence/dist/esm/AnimatePresence.mjs
var import_react5 = require("react");

// ../../node_modules/@tamagui/animate-presence/dist/esm/LayoutGroupContext.mjs
var import_react2 = __toESM(require("react"), 1);
var LayoutGroupContext = import_react2.default.createContext({});

// ../../node_modules/@tamagui/use-presence/dist/esm/PresenceContext.mjs
var React4 = __toESM(require("react"), 1);
var import_jsx_runtime = require("react/jsx-runtime");
var PresenceContext = React4.createContext(null);

// ../../node_modules/@tamagui/animate-presence/dist/esm/PresenceChild.mjs
var React5 = __toESM(require("react"), 1);
var import_react3 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var PresenceChild = React5.memo(({
  children,
  initial,
  isPresent,
  onExitComplete,
  exitVariant,
  enterVariant,
  enterExitVariant,
  presenceAffectsLayout,
  custom
}) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = (0, import_react3.useId)() || "";
  const context = React5.useMemo(
    () => {
      return {
        id,
        initial,
        isPresent,
        custom,
        exitVariant,
        enterVariant,
        enterExitVariant,
        onExitComplete: /* @__PURE__ */ __name(() => {
          presenceChildren.set(id, true);
          for (const isComplete of presenceChildren.values()) {
            if (!isComplete) {
              return;
            }
          }
          onExitComplete?.();
        }, "onExitComplete"),
        register: /* @__PURE__ */ __name(() => {
          presenceChildren.set(id, false);
          return () => presenceChildren.delete(id);
        }, "register")
      };
    },
    /**
     * If the presence of a child affects the layout of the components around it,
     * we want to make a new context value to ensure they get re-rendered
     * so they can detect that layout change.
     */
    // @ts-expect-error its ok
    presenceAffectsLayout ? void 0 : [isPresent, exitVariant, enterVariant]
  );
  React5.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  React5.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete?.();
  }, [isPresent]);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(PresenceContext.Provider, {
    value: context,
    children
  });
});
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
__name(newChildrenMap, "newChildrenMap");

// ../../node_modules/@tamagui/animate-presence/dist/esm/AnimatePresence.mjs
var import_jsx_runtime3 = require("react/jsx-runtime");
var getChildKey = /* @__PURE__ */ __name((child) => {
  return child.key || (() => {
    const ct = child.type;
    const defaultName = ct["displayName"] || ct["name"] || "";
    if (ct && typeof ct === "object" && "staticConfig" in ct) {
      return ct.staticConfig.componentName || defaultName;
    }
    return defaultName;
  })();
}, "getChildKey");
function onlyElements(children) {
  const filtered = [];
  import_react5.Children.forEach(children, (child) => {
    if ((0, import_react5.isValidElement)(child)) filtered.push(child);
  });
  return filtered;
}
__name(onlyElements, "onlyElements");
var AnimatePresence = /* @__PURE__ */ __name(({
  children,
  enterVariant,
  exitVariant,
  enterExitVariant,
  initial = true,
  onExitComplete,
  exitBeforeEnter,
  mode,
  presenceAffectsLayout = true,
  custom,
  passThrough
}) => {
  const effectiveMode = mode ?? (exitBeforeEnter ? "wait" : "sync");
  const presentChildren = (0, import_react5.useMemo)(() => onlyElements(children), [children]);
  const presentKeys = presentChildren.map(getChildKey);
  const isInitialRender = (0, import_react5.useRef)(true);
  const frozenCustomRef = (0, import_react5.useRef)(/* @__PURE__ */ new Map());
  const pendingPresentChildren = (0, import_react5.useRef)(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const [diffedChildren, setDiffedChildren] = (0, import_react5.useState)(presentChildren);
  const [renderedChildren, setRenderedChildren] = (0, import_react5.useState)(presentChildren);
  const forceRender = (0, import_react5.useContext)(LayoutGroupContext).forceRender ?? useForceUpdate();
  if (passThrough) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_jsx_runtime3.Fragment, {
      children
    });
  }
  (0, import_react4.useInsertionEffect)(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        frozenCustomRef.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        if (!frozenCustomRef.current.has(key)) {
          frozenCustomRef.current.set(key, custom);
        }
      }
    }
    const exitingChildren = renderedChildren.filter((child) => !presentKeys.includes(getChildKey(child)));
    if (effectiveMode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_jsx_runtime3.Fragment, {
    children: renderedChildren.map((child) => {
      const key = getChildKey(child);
      const isPresent = presentChildren === renderedChildren || presentKeys.includes(key);
      const onExit = /* @__PURE__ */ __name(() => {
        if (exitComplete.has(key)) {
          exitComplete.set(key, true);
        } else {
          return;
        }
        let isEveryExitComplete = true;
        exitComplete.forEach((isExitComplete) => {
          if (!isExitComplete) isEveryExitComplete = false;
        });
        if (isEveryExitComplete) {
          forceRender?.();
          setRenderedChildren(pendingPresentChildren.current);
          onExitComplete?.();
        }
      }, "onExit");
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(PresenceChild, {
        isPresent,
        initial: !isInitialRender.current || initial ? void 0 : false,
        custom: isPresent ? custom : frozenCustomRef.current.get(key) ?? custom,
        presenceAffectsLayout,
        enterExitVariant,
        enterVariant,
        exitVariant,
        onExitComplete: isPresent ? void 0 : onExit,
        children: child
      }, key);
    })
  });
}, "AnimatePresence");
AnimatePresence.displayName = "AnimatePresence";

// ../../node_modules/@tamagui/constants/dist/esm/constants.mjs
var import_react6 = require("react");
var isBrowser = typeof navigator !== "undefined" && typeof location !== "undefined";
var isClient = isBrowser;
var isChrome = typeof navigator !== "undefined" && /Chrome/.test(navigator.userAgent || "");
var isWebTouchable = isClient && ("ontouchstart" in window || navigator.maxTouchPoints > 0);
var isAndroid = process.env.TEST_NATIVE_PLATFORM === "android" || process.env.TEST_NATIVE_PLATFORM === "androidtv";
var isIos = process.env.TEST_NATIVE_PLATFORM === "ios" || process.env.TEST_NATIVE_PLATFORM === "tvos";
var supportsDynamicColorIOS = isIos || process.env.TAMAGUI_DYNAMIC_COLOR_IOS === "1";
var isTV = process.env.TEST_NATIVE_PLATFORM === "androidtv" || process.env.TEST_NATIVE_PLATFORM === "tvos";

// ../../node_modules/@tamagui/stacks/dist/esm/Stacks.mjs
var import_core2 = require("@tamagui/core");

// ../../node_modules/@tamagui/stacks/dist/esm/getElevation.mjs
var import_core = require("@tamagui/core");
var getElevation = /* @__PURE__ */ __name((size, extras) => {
  if (!size) return;
  const {
    tokens
  } = extras;
  const token = tokens.size[size];
  const sizeNum = (0, import_core.isVariable)(token) ? +token.val : size;
  return getSizedElevation(sizeNum, extras);
}, "getElevation");
var getSizedElevation = /* @__PURE__ */ __name((val, {
  theme,
  tokens
}) => {
  let num = 0;
  if (val === true) {
    const val2 = (0, import_core.getVariableValue)(tokens.size["true"]);
    if (typeof val2 === "number") {
      num = val2;
    } else {
      num = 10;
    }
  } else {
    num = +val;
  }
  if (num === 0) {
    return;
  }
  const [height, shadowRadius] = [Math.round(num / 4 + 1), Math.round(num / 2 + 2)];
  const shadow = {
    shadowColor: theme.shadowColor,
    shadowRadius,
    shadowOffset: {
      height,
      width: 0
    },
    ...import_core.isAndroid ? {
      elevationAndroid: 2 * height
    } : {}
  };
  return shadow;
}, "getSizedElevation");

// ../../node_modules/@tamagui/stacks/dist/esm/Stacks.mjs
var fullscreenStyle = {
  position: "absolute",
  inset: 0
};
var variants = {
  fullscreen: {
    true: fullscreenStyle
  },
  elevation: {
    "...size": getElevation,
    ":number": getElevation
  }
};
var YStack = (0, import_core2.styled)(import_core2.View, {
  flexDirection: "column",
  variants
});
YStack["displayName"] = "YStack";
var XStack = (0, import_core2.styled)(import_core2.View, {
  flexDirection: "row",
  variants
});
XStack["displayName"] = "XStack";
var ZStack = (0, import_core2.styled)(YStack, {
  position: "relative"
}, {
  neverFlatten: true,
  isZStack: true
});
ZStack["displayName"] = "ZStack";

// ../../node_modules/@tamagui/stacks/dist/esm/ThemeableStack.mjs
var import_core3 = require("@tamagui/core");

// ../../node_modules/@tamagui/stacks/dist/esm/variants.mjs
var elevate = {
  true: /* @__PURE__ */ __name((_, extras) => {
    return getElevation(extras.props["size"], extras);
  }, "true")
};
var bordered = /* @__PURE__ */ __name((val, {
  props
}) => {
  return {
    // TODO size it with size in '...size'
    borderWidth: typeof val === "number" ? val : 1,
    borderColor: "$borderColor"
  };
}, "bordered");
var circularStyle = {
  borderRadius: 1e5,
  padding: 0
};
var circular = {
  true: /* @__PURE__ */ __name((_, {
    props,
    tokens
  }) => {
    if (!("size" in props)) {
      return circularStyle;
    }
    const size = typeof props.size === "number" ? props.size : tokens.size[props.size];
    return {
      ...circularStyle,
      width: size,
      height: size,
      maxWidth: size,
      maxHeight: size,
      minWidth: size,
      minHeight: size
    };
  }, "true")
};

// ../../node_modules/@tamagui/stacks/dist/esm/ThemeableStack.mjs
var chromelessStyle = {
  backgroundColor: "transparent",
  borderColor: "transparent",
  shadowColor: "transparent",
  hoverStyle: {
    borderColor: "transparent"
  }
};
var themeableVariants = {
  circular,
  elevate,
  bordered: {
    true: bordered
  },
  transparent: {
    true: {
      backgroundColor: "transparent"
    }
  },
  chromeless: {
    true: chromelessStyle,
    all: {
      ...chromelessStyle,
      hoverStyle: chromelessStyle,
      pressStyle: chromelessStyle,
      focusStyle: chromelessStyle
    }
  }
};
var ThemeableStack = (0, import_core3.styled)(YStack, {
  variants: themeableVariants
});

// ../../node_modules/@tamagui/get-font-sized/dist/esm/index.mjs
var import_web = require("@tamagui/web");
var getFontSized = /* @__PURE__ */ __name((sizeTokenIn = "$true", {
  font,
  fontFamily,
  props
}) => {
  if (!font) {
    return {
      fontSize: sizeTokenIn
    };
  }
  const sizeToken = sizeTokenIn === "$true" ? getDefaultSizeToken(font) : sizeTokenIn;
  const style = {};
  const fontSize = font.size[sizeToken];
  const lineHeight = font.lineHeight?.[sizeToken];
  const fontWeight = font.weight?.[sizeToken];
  const letterSpacing = font.letterSpacing?.[sizeToken];
  const textTransform = font.transform?.[sizeToken];
  const fontStyle = props.fontStyle ?? font.style?.[sizeToken];
  const color = props.color ?? font.color?.[sizeToken];
  if (fontStyle) style.fontStyle = fontStyle;
  if (textTransform) style.textTransform = textTransform;
  if (fontFamily) style.fontFamily = fontFamily;
  if (fontWeight) style.fontWeight = fontWeight;
  if (letterSpacing) style.letterSpacing = letterSpacing;
  if (fontSize) style.fontSize = fontSize;
  if (lineHeight) style.lineHeight = lineHeight;
  if (color) style.color = color;
  if (process.env.NODE_ENV === "development") {
    if (props["debug"] && props["debug"] === "verbose") {
      console.groupCollapsed("  \u{1F539} getFontSized", sizeTokenIn, sizeToken);
      if (isClient) {
        console.info({
          style,
          props,
          font
        });
      }
      console.groupEnd();
    }
  }
  return style;
}, "getFontSized");
var SizableText = (0, import_web.styled)(import_web.Text, {
  name: "SizableText",
  fontFamily: "$body",
  variants: {
    size: {
      "...fontSize": getFontSized
    }
  },
  defaultVariants: {
    size: "$true"
  }
});
var cache = /* @__PURE__ */ new WeakMap();
function getDefaultSizeToken(font) {
  if (typeof font === "object" && cache.has(font)) {
    return cache.get(font);
  }
  const tokens = (0, import_web.getTokens)();
  const sizeTokens = "$true" in font.size ? font.size : tokens?.size;
  if (!sizeTokens) {
    return Object.keys(font.size)[3];
  }
  const sizeDefault = sizeTokens["$true"];
  const sizeDefaultSpecific = sizeDefault ? Object.keys(sizeTokens).find((x) => x !== "$true" && sizeTokens[x]["val"] === sizeDefault["val"]) : null;
  if (!sizeDefault || !sizeDefaultSpecific) {
    if (process.env.NODE_ENV === "development") {
      console.warn(`No default size is set in your tokens for the "true" key, fonts will be inconsistent.

      Fix this by having consistent tokens across fonts and sizes and setting a true key for your size tokens, or
      set true keys for all your font tokens: "size", "lineHeight", "fontStyle", etc.`);
    }
    return Object.keys(font.size)[3];
  }
  cache.set(font, sizeDefaultSpecific);
  return sizeDefaultSpecific;
}
__name(getDefaultSizeToken, "getDefaultSizeToken");

// ../../node_modules/@tamagui/text/dist/esm/SizableText.mjs
var import_web2 = require("@tamagui/web");
var SizableText2 = (0, import_web2.styled)(import_web2.Text, {
  name: "SizableText",
  fontFamily: "$body",
  variants: {
    unstyled: {
      false: {
        size: "$true",
        color: "$color"
      }
    },
    size: getFontSized
  },
  defaultVariants: {
    unstyled: process.env.TAMAGUI_HEADLESS === "1"
  }
});
SizableText2.staticConfig.inlineProps = /* @__PURE__ */ new Set([...SizableText2.staticConfig.inlineProps || [], "maxFontSizeMultiplier"]);
SizableText2.staticConfig.variants.fontFamily = {
  "...": /* @__PURE__ */ __name((val, extras) => {
    if (val === "inherit") {
      return {
        fontFamily: "inherit"
      };
    }
    const sizeProp = extras.props["size"];
    const fontSizeProp = extras.props["fontSize"];
    const size = sizeProp === "$true" && fontSizeProp ? fontSizeProp : extras.props["size"] || "$true";
    return getFontSized(size, extras);
  }, "...")
};

// ../../node_modules/@tamagui/text/dist/esm/Paragraph.mjs
var import_web3 = require("@tamagui/web");
var Paragraph = (0, import_web3.styled)(SizableText2, {
  name: "Paragraph",
  render: "p",
  userSelect: "auto",
  color: "$color",
  size: "$true",
  whiteSpace: "normal"
});

// ../../node_modules/@tamagui/text/dist/esm/Headings.mjs
var import_web4 = require("@tamagui/web");
var Heading = (0, import_web4.styled)(Paragraph, {
  render: "span",
  name: "Heading",
  role: "heading",
  fontFamily: "$heading",
  size: "$8",
  margin: 0
});
var H1 = (0, import_web4.styled)(Heading, {
  name: "H1",
  render: "h1",
  variants: {
    unstyled: {
      false: {
        size: "$10"
      }
    }
  },
  defaultVariants: {
    unstyled: process.env.TAMAGUI_HEADLESS === "1" ? true : false
  }
});
var H2 = (0, import_web4.styled)(Heading, {
  name: "H2",
  render: "h2",
  variants: {
    unstyled: {
      false: {
        size: "$9"
      }
    }
  },
  defaultVariants: {
    unstyled: process.env.TAMAGUI_HEADLESS === "1" ? true : false
  }
});
var H3 = (0, import_web4.styled)(Heading, {
  name: "H3",
  render: "h3",
  variants: {
    unstyled: {
      false: {
        size: "$8"
      }
    }
  },
  defaultVariants: {
    unstyled: process.env.TAMAGUI_HEADLESS === "1" ? true : false
  }
});
var H4 = (0, import_web4.styled)(Heading, {
  name: "H4",
  render: "h4",
  variants: {
    unstyled: {
      false: {
        size: "$7"
      }
    }
  },
  defaultVariants: {
    unstyled: process.env.TAMAGUI_HEADLESS === "1" ? true : false
  }
});
var H5 = (0, import_web4.styled)(Heading, {
  name: "H5",
  render: "h5",
  variants: {
    unstyled: {
      false: {
        size: "$6"
      }
    }
  },
  defaultVariants: {
    unstyled: process.env.TAMAGUI_HEADLESS === "1" ? true : false
  }
});
var H6 = (0, import_web4.styled)(Heading, {
  name: "H6",
  render: "h6",
  variants: {
    unstyled: {
      false: {
        size: "$5"
      }
    }
  },
  defaultVariants: {
    unstyled: process.env.TAMAGUI_HEADLESS === "1" ? true : false
  }
});

// ../../node_modules/@tamagui/shapes/dist/esm/Square.mjs
var import_web5 = require("@tamagui/web");

// ../../node_modules/@tamagui/shapes/dist/esm/getShapeSize.mjs
var getShapeSize = /* @__PURE__ */ __name((size, {
  tokens
}) => {
  const width = tokens.size[size] ?? size;
  const height = tokens.size[size] ?? size;
  return {
    width,
    height,
    minWidth: width,
    maxWidth: width,
    maxHeight: height,
    minHeight: height
  };
}, "getShapeSize");

// ../../node_modules/@tamagui/shapes/dist/esm/Square.mjs
var Square = (0, import_web5.styled)(ThemeableStack, {
  name: "Square",
  alignItems: "center",
  justifyContent: "center",
  variants: {
    size: {
      "...size": getShapeSize,
      ":number": getShapeSize
    }
  }
}, {
  memo: true
});

// ../../packages/ui/src/components/collapsible.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function Collapsible({
  children,
  title
}) {
  const [isOpen, setIsOpen] = (0, import_react7.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(YStack, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
      XStack,
      {
        alignItems: "center",
        gap: "$2",
        pressStyle: { opacity: 0.7 },
        onPress: () => setIsOpen((value) => !value),
        cursor: "pointer",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            Square,
            {
              backgroundColor: "$backgroundHover",
              borderRadius: "$3",
              width: 24,
              height: 24,
              alignItems: "center",
              justifyContent: "center",
              rotate: isOpen ? "-90deg" : "90deg",
              children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Paragraph, { fontSize: 14, fontWeight: "700", children: "\u203A" })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Paragraph, { size: "$2", children: title })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(AnimatePresence, { children: isOpen && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      YStack,
      {
        animation: "quick",
        enterStyle: { opacity: 0, height: 0 },
        exitStyle: { opacity: 0, height: 0 },
        opacity: 1,
        height: "auto",
        marginTop: "$3",
        marginLeft: "$4",
        padding: "$4",
        backgroundColor: "$backgroundHover",
        borderRadius: "$3",
        gap: "$2",
        children
      }
    ) })
  ] });
}
__name(Collapsible, "Collapsible");

// ../../packages/ui/src/screens/explore-screen.tsx
var import_react_native = require("@tamagui/react-native-web-lite");
var import_jsx_runtime5 = require("react/jsx-runtime");
function CodeText({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    SizableText2,
    {
      fontFamily: "$mono",
      fontSize: "$2",
      backgroundColor: "$backgroundHover",
      paddingHorizontal: "$1",
      borderRadius: "$2",
      children
    }
  );
}
__name(CodeText, "CodeText");
function ExternalLink({
  href,
  children
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_react_native.Pressable, { onPress: () => import_react_native.Linking.openURL(href), children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Paragraph, { color: "$blue10", textDecorationLine: "underline", children }) });
}
__name(ExternalLink, "ExternalLink");
function WebBadge({
  colorScheme,
  expoVersion,
  expoBadgeLight,
  expoBadgeDark
}) {
  if (import_react_native.Platform.OS !== "web" || !expoBadgeLight || !expoBadgeDark) {
    return null;
  }
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(YStack, { padding: "$5", alignItems: "center", gap: "$2", children: [
    expoVersion && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      SizableText2,
      {
        fontFamily: "$mono",
        fontSize: "$2",
        color: "$color10",
        textAlign: "center",
        children: [
          "v",
          expoVersion
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      import_react_native.Image,
      {
        source: colorScheme === "dark" ? expoBadgeDark : expoBadgeLight,
        style: { width: 123, aspectRatio: 123 / 24 }
      }
    )
  ] });
}
__name(WebBadge, "WebBadge");
function ExploreScreen({
  tutorialImage,
  reactLogo,
  colorScheme,
  expoVersion,
  expoBadgeLight,
  expoBadgeDark
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(YStack, { maxWidth: 800, flexGrow: 1, padding: "$4", gap: "$5", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(YStack, { gap: "$3", alignItems: "center", paddingVertical: "$6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Paragraph, { fontSize: "$6", fontWeight: "600", children: "Explore" }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Paragraph, { color: "$color10", textAlign: "center", children: [
        "This starter app includes example",
        "\n",
        "code to help you get started."
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
        import_react_native.Pressable,
        {
          onPress: () => import_react_native.Linking.openURL("https://docs.expo.dev"),
          style: ({ pressed }) => ({ opacity: pressed ? 0.7 : 1 }),
          children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            XStack,
            {
              backgroundColor: "$backgroundHover",
              paddingHorizontal: "$4",
              paddingVertical: "$2",
              borderRadius: "$5",
              alignItems: "center",
              gap: "$1",
              children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Paragraph, { color: "$blue10", children: "Expo documentation" })
            }
          )
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(YStack, { gap: "$5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Collapsible, { title: "File-based routing", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Paragraph, { size: "$2", children: [
          "This app has two screens: ",
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CodeText, { children: "src/app/index.tsx" }),
          " and",
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CodeText, { children: "src/app/explore.tsx" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Paragraph, { size: "$2", children: [
          "The layout file in ",
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CodeText, { children: "src/app/_layout.tsx" }),
          " sets up the tab navigator."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ExternalLink, { href: "https://docs.expo.dev/router/introduction", children: "Learn more" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Collapsible, { title: "Android, iOS, and web support", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        YStack,
        {
          backgroundColor: "$backgroundHover",
          borderRadius: "$3",
          padding: "$4",
          alignItems: "center",
          gap: "$2",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Paragraph, { size: "$2", children: [
              "You can open this project on Android, iOS, and the web. To open the web version, press ",
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SizableText2, { fontWeight: "700", children: "w" }),
              " in the terminal running this project."
            ] }),
            tutorialImage && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              import_react_native.Image,
              {
                source: tutorialImage,
                style: { width: "100%", aspectRatio: 296 / 171, borderRadius: 12 }
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Collapsible, { title: "Images", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Paragraph, { size: "$2", children: [
          "For static images, you can use the ",
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CodeText, { children: "@2x" }),
          " and",
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CodeText, { children: "@3x" }),
          " suffixes to provide files for different screen densities."
        ] }),
        reactLogo && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          import_react_native.Image,
          {
            source: reactLogo,
            style: { width: 100, height: 100, alignSelf: "center" }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ExternalLink, { href: "https://reactnative.dev/docs/images", children: "Learn more" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Collapsible, { title: "Light and dark mode components", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Paragraph, { size: "$2", children: [
          "This template has light and dark mode support. The",
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CodeText, { children: "useColorScheme()" }),
          " hook lets you inspect what the user's current color scheme is, and so you can adjust UI colors accordingly."
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ExternalLink, { href: "https://docs.expo.dev/develop/user-interface/color-themes/", children: "Learn more" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Collapsible, { title: "Animations", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Paragraph, { size: "$2", children: [
        "This template includes an example of an animated component. The",
        " ",
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CodeText, { children: "Collapsible" }),
        " component uses Tamagui animations to animate opening this hint."
      ] }) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      WebBadge,
      {
        colorScheme,
        expoVersion,
        expoBadgeLight,
        expoBadgeDark
      }
    )
  ] });
}
__name(ExploreScreen, "ExploreScreen");

// ../../packages/ui/src/screens/home-screen.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function HomeScreen() {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
    YStack,
    {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100%",
      padding: "$4",
      gap: "$2",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(H1, { color: "$color", children: "x-react-app" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Paragraph, { color: "$color", children: "Web interface powered by Next.js and Tamagui." })
      ]
    }
  );
}
__name(HomeScreen, "HomeScreen");
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Collapsible,
  ExploreScreen,
  HomeScreen
});
