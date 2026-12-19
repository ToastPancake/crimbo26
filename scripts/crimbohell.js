"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  main: () => main
});
module.exports = __toCommonJS(index_exports);

// src/GrimArgs.ts
var import_kolmafia = require("kolmafia");
function _toConsumableArray(r) {
  var a = _iterableToArray(r);
  return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArray(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done; ) o.push(t.value);
    return o;
  }
}
function _createForOfIteratorHelper(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray(r)) || t && r && "number" == typeof r.length) {
      e && (r = e);
      var _n = 0, F = function F2() {
      };
      return { s: F, n: function n() {
        return _n >= r.length ? { done: true } : { done: false, value: r[_n++] };
      }, e: function e2(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, i = false;
  return { s: function s() {
    e = e.call(r);
  }, n: function n() {
    var r2 = e.next();
    return a = r2.done, r2;
  }, e: function e2(r2) {
    i = true, o = r2;
  }, f: function f() {
    try {
      if (!a) {
        var r2 = e.return;
        if (null != r2 && (r2 = r2.call(e), Object(r2) !== r2)) throw TypeError("iterator result is not an object");
      }
    } finally {
      if (i) throw o;
    }
  } };
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}
function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
      _defineProperty(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _classCallCheck(a, o) {
  if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey(o.key), o);
  }
}
function _createClass(e, r, t) {
  return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: false }), e;
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive(t, e) {
  if ("object" != typeof t && "function" != typeof t || !t) return t;
  for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--; ) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
var Args = /* @__PURE__ */ (function() {
  function Args2() {
    _classCallCheck(this, Args2);
  }
  return _createClass(Args2, null, [{
    key: "custom",
    value: function custom(spec, parser, valueHelpName) {
      var _spec$options, _spec$options2;
      var raw_options = (_spec$options = spec.options) === null || _spec$options === void 0 ? void 0 : _spec$options.map((option) => option[0]);
      if ("default" in spec && raw_options) {
        if (!raw_options.includes(spec.default)) {
          (0, import_kolmafia.abort)(`Invalid default value ${spec.default}`);
        }
      }
      return _objectSpread(_objectSpread(
        {},
        spec
      ), {}, {
        valueHelpName,
        parser: (function(_parser) {
          function parser2(_x) {
            return _parser.apply(this, arguments);
          }
          parser2.toString = function() {
            return _parser.toString();
          };
          return parser2;
        })((value) => {
          var parsed_value = parser(value);
          if (parsed_value === void 0 || parsed_value instanceof ParseError) {
            return parsed_value;
          }
          if (raw_options) {
            if (!raw_options.includes(parsed_value)) {
              return new ParseError(
                `received ${value} which was not in the allowed options`
              );
            }
          }
          return parsed_value;
        }),
        options: (_spec$options2 = spec.options) === null || _spec$options2 === void 0 ? void 0 : _spec$options2.map((a) => [`${a[0]}`, a[1]])
      });
    }
    /**
     * Create an array argument for a given type.
     * @param spec Specification for this argument.
     * @param argFromSpec A function to create a non-array version of this arg.
     * @returns An argument.
     */
  }, {
    key: "arrayFromArg",
    value: function arrayFromArg(spec, argFromSpec) {
      var _spec$options3, _spec$options4;
      var spec_without_default = _objectSpread({}, spec);
      if ("default" in spec_without_default) {
        delete spec_without_default["default"];
      }
      var arg = argFromSpec.call(this, spec_without_default);
      var raw_options = (_spec$options3 = spec.options) === null || _spec$options3 === void 0 ? void 0 : _spec$options3.map((option) => option[0]);
      if ("default" in spec && raw_options) {
        var _iterator = _createForOfIteratorHelper(
          spec.default
        ), _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done; ) {
            var default_entry = _step.value;
            if (!raw_options.includes(default_entry)) {
              (0, import_kolmafia.abort)(`Invalid default value ${spec.default}`);
            }
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      }
      var separator = spec.separator ?? ",";
      var arrayParser = (value) => {
        var values = value.split(separator);
        if (!spec.noTrim) {
          values = values.map((v) => v.trim());
        }
        var result = values.map((v) => arg.parser(v));
        var error = result.find((v) => v instanceof ParseError);
        if (error) {
          return error;
        }
        var failure_index = result.indexOf(void 0);
        if (failure_index !== -1) {
          return new ParseError(
            `components expected ${arg.valueHelpName} but could not parse ${values[failure_index]}`
          );
        }
        return result;
      };
      return _objectSpread(_objectSpread(
        {},
        spec
      ), {}, {
        valueHelpName: `${arg.valueHelpName}${separator} ${arg.valueHelpName}${separator} ...`,
        parser: arrayParser,
        options: (_spec$options4 = spec.options) === null || _spec$options4 === void 0 ? void 0 : _spec$options4.map((a) => [`${a[0]}`, a[1]])
      });
    }
    /**
     * Create a string argument.
     * @param spec Specification for this argument. See {@link ArgSpec} for details.
     */
  }, {
    key: "string",
    value: function string(spec) {
      return this.custom(spec, (value) => value, "TEXT");
    }
    /**
     * Create a string[] argument.
     * @param spec Specification for this argument. See {@link ArraySpec} for details.
     */
  }, {
    key: "strings",
    value: function strings(spec) {
      return this.arrayFromArg(spec, this.string);
    }
    /**
     * Create a number argument.
     * @param spec Specification for this argument. See {@link ArgSpec} for details.
     */
  }, {
    key: "number",
    value: function number(spec) {
      return this.custom(
        spec,
        (value) => isNaN(Number(value)) ? void 0 : Number(value),
        "NUMBER"
      );
    }
    /**
     * Create a number[] argument.
     * @param spec Specification for this argument. See {@link ArraySpec} for details.
     */
  }, {
    key: "numbers",
    value: function numbers(spec) {
      return this.arrayFromArg(spec, this.number);
    }
    /**
     * Create a boolean argument.
     * @param spec Specification for this argument. See {@link ArgSpec} for details.
     */
  }, {
    key: "boolean",
    value: function boolean(spec) {
      return this.custom(
        spec,
        (value) => {
          if (value.toLowerCase() === "true") {
            return true;
          }
          if (value.toLowerCase() === "false") {
            return false;
          }
          return void 0;
        },
        "BOOLEAN"
      );
    }
    /**
     * Create a boolean[] argument.
     * @param spec Specification for this argument. See {@link ArraySpec} for details.
     */
  }, {
    key: "booleans",
    value: function booleans(spec) {
      return this.arrayFromArg(spec, this.boolean);
    }
    /**
     * Create a flag.
     * @param spec Specification for this argument. See {@link ArgSpec} for details.
     */
  }, {
    key: "flag",
    value: function flag(spec) {
      return this.custom(
        spec,
        (value) => {
          if (value.toLowerCase() === "true") {
            return true;
          }
          if (value.toLowerCase() === "false") {
            return false;
          }
          return void 0;
        },
        "FLAG"
      );
    }
    /**
     * Create a group of arguments that will be printed separately in the help.
     *
     * Note that keys in the group must still be globally distinct.
     *
     * @param groupName The display name for the group in help.
     * @param args A JS object specifying the script arguments. Its values should
     *    be {@link Arg} objects (created by Args.string, Args.number, or others)
     *    or groups of arguments (created by Args.group).
     */
  }, {
    key: "group",
    value: function group(groupName, args2, hidden) {
      return {
        name: groupName,
        args: args2,
        hidden
      };
    }
    /**
     * Create a set of input arguments for a script.
     * @param scriptName Prefix for property names; often the name of the script.
     * @param scriptHelp Brief description of this script, for the help message.
     * @param args A JS object specifying the script arguments. Its values should
     *    be {@link Arg} objects (created by Args.string, Args.number, or others)
     *    or groups of arguments (created by Args.group).
     * @param options Config options for the args and arg parser.
     * @returns An object which can hold parsed argument values. The keys of this
     *    object are identical to the keys in 'args'.
     */
  }, {
    key: "create",
    value: function create(scriptName, scriptHelp, args2, options) {
      _traverse(args2, (keySpec, key2) => {
        if (key2 === "help" || keySpec.key === "help") {
          (0, import_kolmafia.abort)(`help is a reserved argument name`);
        }
      });
      var argsWithHelp = _objectSpread(_objectSpread(
        {},
        args2
      ), {}, {
        help: this.flag({ help: "Show this message and exit.", setting: "" })
      });
      var res = _objectSpread(_objectSpread(
        {},
        _loadDefaultValues(argsWithHelp)
      ), {}, {
        [specSymbol]: argsWithHelp,
        [scriptSymbol]: scriptName,
        [scriptHelpSymbol]: scriptHelp,
        [optionsSymbol]: options ?? {}
      });
      if (options !== null && options !== void 0 && options.positionalArgs) {
        var keys = [];
        var metadata = Args2.getMetadata(res);
        metadata.traverse((keySpec, key2) => {
          keys.push(keySpec.key ?? key2);
        });
        var _iterator2 = _createForOfIteratorHelper(
          options.positionalArgs
        ), _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
            var arg = _step2.value;
            if (!keys.includes(arg)) {
              (0, import_kolmafia.abort)(`Unknown key for positional arg: ${arg}`);
            }
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
      }
      return res;
    }
    /**
     * Parse the command line input into the provided script arguments.
     * @param args An object to hold the parsed argument values, from Args.create(*).
     * @param command The command line input.
     * @param includeSettings If true, parse values from settings as well.
     */
  }, {
    key: "fill",
    value: function fill(args2, command) {
      var includeSettings = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : true;
      var metadata = Args2.getMetadata(args2);
      var keys = /* @__PURE__ */ new Map();
      var flags = /* @__PURE__ */ new Map();
      var aliased = /* @__PURE__ */ new Map();
      metadata.traverse((keySpec, key2) => {
        var name = keySpec.key ?? key2;
        var namesToMap = [name].concat(_toConsumableArray(keySpec.aliases ?? []));
        var _iterator3 = _createForOfIteratorHelper(
          namesToMap
        ), _step3;
        try {
          for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
            var _metadata$options;
            var n = _step3.value;
            var lower = (_metadata$options = metadata.options) !== null && _metadata$options !== void 0 && _metadata$options.caseSensitive ? n : n.toLowerCase();
            if (flags.has(lower) || keys.has(lower)) {
              (0, import_kolmafia.abort)(
                `Duplicate arg key '${n}' ${n !== name ? `(alias for '${name}') ` : ""}is ${aliased.has(lower) ? `already aliased to '${aliased.get(lower)}'` : "not allowed"}`
              );
            }
            if (n !== name) {
              aliased.set(lower, name);
            }
            if (keySpec.valueHelpName === "FLAG" || keySpec.valueHelpName === "BOOLEAN") {
              flags.set(lower, name);
            } else {
              keys.set(lower, name);
            }
          }
        } catch (err) {
          _iterator3.e(err);
        } finally {
          _iterator3.f();
        }
      });
      if (includeSettings) {
        metadata.traverseAndMaybeSet(args2, (keySpec, key2) => {
          var setting = keySpec.setting ?? `${metadata.scriptName}_${keySpec.key ?? key2}`;
          if (setting === "") {
            return void 0;
          }
          var value_str = (0, import_kolmafia.getProperty)(setting);
          if (value_str === "") {
            return void 0;
          }
          return parseAndValidate(keySpec, `Setting ${setting}`, value_str);
        });
      }
      if (command === void 0 || command === "") {
        return;
      }
      var parsed = new CommandParser(
        command,
        keys,
        flags,
        metadata.options.positionalArgs ?? [],
        metadata.options.caseSensitive ?? false
      ).parse();
      metadata.traverseAndMaybeSet(args2, (keySpec, key2) => {
        var argKey = keySpec.key ?? key2;
        var value_str = parsed.get(argKey);
        if (value_str === void 0) {
          return void 0;
        }
        return parseAndValidate(keySpec, `Argument ${argKey}`, value_str);
      });
    }
    /**
     * Parse command line input into a new set of script arguments.
     * @param scriptName Prefix to use in property names; typically the name of the script.
     * @param scriptHelp Brief description of this script, for the help message.
     * @param spec An object specifying the script arguments.
     * @param command The command line input.
     * @param options Config options for the args and arg parser.
     */
  }, {
    key: "parse",
    value: function parse(scriptName, scriptHelp, spec, command, options) {
      var args2 = this.create(scriptName, scriptHelp, spec, options);
      this.fill(args2, command);
      return args2;
    }
    /**
     * Print a description of the script arguments to the CLI.
     *
     * First, all top-level argument descriptions are printed in the order they
     * were defined. Afterwards, descriptions for groups of arguments are printed
     * in the order they were defined.
     *
     * @param args An object of parsed arguments, from Args.create(*).
     * @param maxOptionsToDisplay If given, do not list more than this many options for each arg.
     */
  }, { key: "showHelp", value: function showHelp(args2, maxOptionsToDisplay) {
    var metadata = Args2.getMetadata(args2);
    (0, import_kolmafia.printHtml)(`${metadata.scriptHelp}`);
    (0, import_kolmafia.printHtml)("");
    (0, import_kolmafia.printHtml)(`<b>${metadata.options.defaultGroupName ?? "Options"}:</b>`);
    metadata.traverse(
      (arg, key2) => {
        if (arg.hidden) {
          return;
        }
        this.showArgHelp(metadata, arg, key2, maxOptionsToDisplay);
      },
      (group, key2) => {
        if (group.hidden) {
          return;
        }
        this.showGroupHelp(metadata, group, key2);
      }
    );
  } }, { key: "showGroupHelp", value: function showGroupHelp(metadata, group, key2) {
    (0, import_kolmafia.printHtml)("");
    (0, import_kolmafia.printHtml)(`<b>${group.name}:</b>`);
  } }, {
    key: "showArgHelp",
    value: function showArgHelp(metadata, arg, key2, maxOptionsToDisplay) {
      var nameText = `<font color='${(0, import_kolmafia.isDarkMode)() ? "yellow" : "blue"}'>${arg.key ?? key2}</font>`;
      var valueText = arg.valueHelpName === "FLAG" ? "" : `<font color='purple'>${arg.valueHelpName}</font>`;
      var helpText = arg.help ?? "";
      var defaultText = "default" in arg ? `<font color='#888888'>[default: ${arg.default}]</font>` : "";
      var settingText = arg.setting === "" ? "" : `<font color='#888888'>[setting: ${arg.setting ?? `${metadata.scriptName}_${arg.key ?? key2}`}]</font>`;
      var aliasesText = arg.aliases && arg.aliases.length > 0 ? `<font color='#888888'>[aliases: ${arg.aliases.join(", ")}]</font>` : "";
      (0, import_kolmafia.printHtml)(
        `&nbsp;&nbsp;${[nameText, valueText, "-", helpText, defaultText, settingText, aliasesText].filter(Boolean).join(" ")}`
      );
      var valueOptions = arg.options ?? [];
      if (valueOptions.length < (maxOptionsToDisplay ?? Number.MAX_VALUE)) {
        var _iterator4 = _createForOfIteratorHelper(
          valueOptions
        ), _step4;
        try {
          for (_iterator4.s(); !(_step4 = _iterator4.n()).done; ) {
            var option = _step4.value;
            if (option.length === 1 || option[1] === void 0) {
              (0, import_kolmafia.printHtml)(
                `&nbsp;&nbsp;&nbsp;&nbsp;<font color='blue'>${nameText}</font> ${option[0]}`
              );
            } else {
              (0, import_kolmafia.printHtml)(
                `&nbsp;&nbsp;&nbsp;&nbsp;<font color='blue'>${nameText}</font> ${option[0]} - ${option[1]}`
              );
            }
          }
        } catch (err) {
          _iterator4.e(err);
        } finally {
          _iterator4.f();
        }
      }
    }
    /**
     * Load the metadata information for a set of arguments. Only for advanced usage.
     *
     * @param args A JS object specifying the script arguments. Its values should
     *    be {@link Arg} objects (created by Args.string, Args.number, or others)
     *    or groups of arguments (created by Args.group).
     * @returns A class containing metadata information.
     */
  }, { key: "getMetadata", value: function getMetadata(args2) {
    return new WrappedArgMetadata(args2);
  } }]);
})();
var ParseError = /* @__PURE__ */ _createClass(
  function ParseError2(message) {
    _classCallCheck(this, ParseError2);
    this.message = message;
  }
);
var specSymbol = /* @__PURE__ */ Symbol("spec");
var scriptSymbol = /* @__PURE__ */ Symbol("script");
var scriptHelpSymbol = /* @__PURE__ */ Symbol("scriptHelp");
var optionsSymbol = /* @__PURE__ */ Symbol("options");
function parseAndValidate(arg, source, value) {
  var parsed_value;
  try {
    parsed_value = arg.parser(value);
  } catch (_unused) {
    parsed_value = void 0;
  }
  if (parsed_value === void 0) {
    (0, import_kolmafia.abort)(
      `${source} expected ${arg.valueHelpName} but could not parse ${value}`
    );
  }
  if (parsed_value instanceof ParseError) {
    (0, import_kolmafia.abort)(`${source} ${parsed_value.message}`);
  }
  return parsed_value;
}
var WrappedArgMetadata = /* @__PURE__ */ (function() {
  function WrappedArgMetadata2(args2) {
    _classCallCheck(this, WrappedArgMetadata2);
    this.spec = args2[specSymbol];
    this.scriptName = args2[scriptSymbol];
    this.scriptHelp = args2[scriptHelpSymbol];
    this.options = args2[optionsSymbol];
  }
  return _createClass(WrappedArgMetadata2, [{
    key: "loadDefaultValues",
    value: function loadDefaultValues() {
      return _loadDefaultValues(this.spec);
    }
    /**
     * Traverse the spec and possibly generate a value for each argument.
     *
     * @param result The object to hold the resulting argument values, typically
     *    the result of loadDefaultValues().
     * @param setTo A function to generate an argument value from each arg spec.
     *    If this function returns undefined, then the argument value is unchanged.
     */
  }, {
    key: "traverseAndMaybeSet",
    value: function traverseAndMaybeSet(result, setTo) {
      return _traverseAndMaybeSet(this.spec, result, setTo);
    }
    /**
     * Traverse the spec and call a method for each argument.
     *
     * @param process A function to call at each arg spec.
     */
  }, { key: "traverse", value: function traverse(process, onGroup) {
    return _traverse(this.spec, process, onGroup);
  } }]);
})();
function _loadDefaultValues(spec) {
  var result = {};
  for (var _k in spec) {
    var argSpec = spec[_k];
    if ("args" in argSpec) {
      result[_k] = _loadDefaultValues(argSpec.args);
    } else {
      if ("default" in argSpec) {
        result[_k] = argSpec.default;
      } else {
        result[_k] = void 0;
      }
    }
  }
  return result;
}
function _traverseAndMaybeSet(spec, result, setTo) {
  var groups = [];
  for (var _k2 in spec) {
    var argSpec = spec[_k2];
    if ("args" in argSpec) {
      groups.push([argSpec, _k2]);
    } else {
      var _value = setTo(argSpec, _k2);
      if (_value === void 0) {
        continue;
      }
      result[_k2] = _value;
    }
  }
  for (var _i = 0, _groups = groups; _i < _groups.length; _i++) {
    var group_and_key = _groups[_i];
    _traverseAndMaybeSet(
      group_and_key[0].args,
      result[group_and_key[1]],
      setTo
    );
  }
}
function _traverse(spec, process, onGroup) {
  var groups = [];
  for (var _k3 in spec) {
    var argSpec = spec[_k3];
    if ("args" in argSpec) {
      groups.push([argSpec, _k3]);
    } else {
      process(argSpec, _k3);
    }
  }
  for (var _i2 = 0, _groups2 = groups; _i2 < _groups2.length; _i2++) {
    var group_and_key = _groups2[_i2];
    onGroup === null || onGroup === void 0 || onGroup(group_and_key[0], group_and_key[1]);
    _traverse(group_and_key[0].args, process, onGroup);
  }
}
var CommandParser = /* @__PURE__ */ (function() {
  function CommandParser2(command, keys, flags, positionalArgs, caseSensitive) {
    _classCallCheck(this, CommandParser2);
    this.command = command;
    this.index = 0;
    this.keys = keys;
    this.flags = flags;
    this.positionalArgs = positionalArgs;
    this.positionalArgsParsed = 0;
    this.caseSensitive = caseSensitive;
  }
  return _createClass(CommandParser2, [{
    key: "parse",
    value: function parse() {
      this.index = 0;
      var result = /* @__PURE__ */ new Map();
      while (!this.finished()) {
        var parsing_negative_flag = false;
        var flag_char = "";
        if (this.peek() === "!" || this.peek() === "-") {
          parsing_negative_flag = true;
          flag_char = this.peek();
          this.consume([flag_char]);
        }
        var startIndex = this.index;
        var _key = this.parseKey();
        var lowerKey = this.caseSensitive ? _key : _key.toLowerCase();
        var resolvedKey = this.flags.get(lowerKey) ?? this.keys.get(lowerKey) ?? lowerKey;
        if (result.has(resolvedKey)) {
          (0, import_kolmafia.abort)(
            `Duplicate key ${_key} (first set to ${result.get(resolvedKey) ?? ""})`
          );
        }
        if (this.flags.has(lowerKey)) {
          if (this.peek() === "=") {
            this.consume(["="]);
            var _value2 = this.parseValue();
            if (["'", '"'].includes(this.prev() ?? "")) {
              this.prevUnquotedKey = void 0;
            } else {
              this.prevUnquotedKey = resolvedKey;
            }
            if (!this.finished()) {
              this.consume([" "]);
            }
            result.set(
              resolvedKey,
              parsing_negative_flag ? flag_char + _value2 : _value2
            );
          } else {
            result.set(resolvedKey, parsing_negative_flag ? "false" : "true");
            if (!this.finished()) {
              this.consume([" "]);
            }
            this.prevUnquotedKey = void 0;
          }
        } else if (this.keys.has(lowerKey)) {
          this.consume(["=", " "]);
          var _value3 = this.parseValue();
          if (["'", '"'].includes(this.prev() ?? "")) {
            this.prevUnquotedKey = void 0;
          } else {
            this.prevUnquotedKey = resolvedKey;
          }
          if (!this.finished()) {
            this.consume([" "]);
          }
          result.set(
            resolvedKey,
            parsing_negative_flag ? flag_char + _value3 : _value3
          );
        } else if (this.positionalArgsParsed < this.positionalArgs.length && this.peek() !== "=") {
          var positionalKey = this.positionalArgs[this.positionalArgsParsed];
          this.positionalArgsParsed++;
          this.index = startIndex;
          var _value4 = this.parseValue();
          if (["'", '"'].includes(this.prev() ?? "")) {
            this.prevUnquotedKey = void 0;
          } else {
            this.prevUnquotedKey = _key;
          }
          if (!this.finished()) {
            this.consume([" "]);
          }
          if (result.has(positionalKey)) {
            (0, import_kolmafia.abort)(
              `Cannot assign ${_value4} to ${positionalKey} (positionally) since ${positionalKey} was already set to ${result.get(positionalKey) ?? ""}`
            );
          }
          result.set(
            positionalKey,
            parsing_negative_flag ? flag_char + _value4 : _value4
          );
        } else {
          if (this.prevUnquotedKey && this.peek() !== "=") {
            (0, import_kolmafia.abort)(
              `Unknown argument: ${_key} (if this should have been parsed as part of ${this.prevUnquotedKey}, you should surround the entire value in quotes)`
            );
          } else {
            (0, import_kolmafia.abort)(`Unknown argument: ${_key}`);
          }
        }
      }
      return result;
    }
    /**
     * @returns True if the entire command has been parsed.
     */
  }, {
    key: "finished",
    value: function finished() {
      return this.index >= this.command.length;
    }
    /**
     * @returns The next character to parse, if it exists.
     */
  }, {
    key: "peek",
    value: function peek() {
      if (this.index >= this.command.length) {
        return void 0;
      }
      return this.command.charAt(this.index);
    }
    /**
     * @returns The character just parsed, if it exists.
     */
  }, {
    key: "prev",
    value: function prev() {
      if (this.index <= 0) {
        return void 0;
      }
      if (this.index >= this.command.length + 1) {
        return void 0;
      }
      return this.command.charAt(this.index - 1);
    }
    /**
     * Advance the internal marker over the next expected character.
     * Throws an error on unexpected characters.
     *
     * @param allowed Characters that are expected.
     */
  }, {
    key: "consume",
    value: function consume(allowed) {
      if (this.finished()) {
        (0, import_kolmafia.abort)(`Expected ${allowed}`);
      }
      if (allowed.includes(this.peek() ?? "")) {
        this.index += 1;
      }
    }
    /**
     * Find the next occurance of one of the provided characters, or the end of
     * the string if the characters never appear again.
     *
     * @param searchValue The characters to locate.
     */
  }, {
    key: "findNext",
    value: function findNext(searchValue) {
      var result = this.command.length;
      var _iterator5 = _createForOfIteratorHelper(
        searchValue
      ), _step5;
      try {
        for (_iterator5.s(); !(_step5 = _iterator5.n()).done; ) {
          var _value5 = _step5.value;
          var index = this.command.indexOf(_value5, this.index);
          if (index !== -1 && index < result) {
            result = index;
          }
        }
      } catch (err) {
        _iterator5.e(err);
      } finally {
        _iterator5.f();
      }
      return result;
    }
    /**
     * Starting from the internal marker, parse a single key.
     * This also advances the internal marker.
     *
     * @returns The next key.
     */
  }, {
    key: "parseKey",
    value: function parseKey() {
      var keyEnd = this.findNext(["=", " "]);
      var key2 = this.command.substring(this.index, keyEnd);
      this.index = keyEnd;
      return key2;
    }
    /**
     * Starting from the internal marker, parse a single value.
     * This also advances the internal marker.
     *
     * Values are a single word or enclosed in matching quotes, i.e. one of:
     *    "[^"]*"
     *    '[^']*"
     *    [^'"][^ ]*
     *
     * Quotes only define a quoted value if it appears at the start.
     * A closing quote is valid only when followed by space or nothing.
     * Backslashes in a quote, escapes the next character
     *
     * @returns The next value.
     */
  }, { key: "parseValue", value: function parseValue() {
    var ch = this.peek();
    if (ch === '"' || ch === "'") {
      return this.parseQuotedValue(ch);
    }
    var first = this.index;
    this.index = this.findNext([" "]);
    return this.command.substring(first, this.index);
  } }, { key: "parseQuotedValue", value: function parseQuotedValue(quote) {
    this.index++;
    var out = "";
    while (!this.finished()) {
      var ch = this.peek();
      if (ch === "\\") {
        this.index++;
        if (this.finished()) {
          out += "\\";
          break;
        }
        out += this.peek();
        this.index++;
        continue;
      } else if (ch === quote) {
        var next = this.command.charAt(this.index + 1);
        if (next === "" || next === " ") {
          this.index++;
          return out;
        }
      }
      out += ch;
      this.index++;
    }
    (0, import_kolmafia.abort)(`No closing ${quote} found for ${quote}${out}`);
  } }]);
})();

// src/args.ts
var args = Args.create(
  "crimbo_26",
  "Preview or collect elemental gem piles and Hell diamonds. Add visit to spend turns.",
  {
    demonprice: Args.number({
      help: "Maximum Meat per Sober Demon drink. Set to 0 to skip demons.",
      default: 100
    }),
    demonbuy: Args.boolean({
      help: "Use this flag to tell the script to buy the needed item for the demon",
      default: false
    }),
    turns: Args.number({
      help: "Turns to spend, eg 'turns=100'. Use a negative number to stop at that many adventures left instead, eg 'turns=-100'. Unlimited if not set"
    }),
    stack: Args.flag({
      help: "Try legal mining tool combinations including the Disembodied Hand. Experimental.",
      setting: ""
    }),
    stats: Args.flag({
      help: "Show logged diamond vein yields by gear and distance, without contacting the map.",
      setting: ""
    }),
    diamondvalue: Args.number({
      help: "Optional Meat per diamond for the demon vs vein comparison.",
      setting: ""
    }),
    diamonds: Args.flag({
      help: "Try affordable neutral Sober Demons first, then ordinary neutral Gem Veins with a mining tool.",
      setting: ""
    }),
    element: Args.string({
      help: "Comma-separated pile elements, e.g. element=cold,sleaze. Defaults to all five.",
      setting: ""
    }),
    autores: Args.flag({
      help: "Allow outfit and familiar changes and resistance skill casts during pile visits.",
      setting: ""
    }),
    fetch: Args.flag({
      help: "Fill missing pile requirements or neutral demon drink requests from crimbo26.lib.co.nz for this run only.",
      setting: ""
    }),
    nofetch: Args.flag({
      help: "Stay local even if fetch is also supplied.",
      setting: ""
    }),
    scan: Args.flag({
      help: "Inspect unlocked, unused gem piles without collecting. Lower resistance manually first.",
      setting: ""
    }),
    list: Args.flag({
      help: "List all matching piles ignoring resistance, or show individual skips during pile visits.",
      setting: ""
    }),
    currentres: Args.flag({
      help: "Limit the pile list to known requirements your current resistances satisfy.",
      setting: ""
    }),
    maxres: Args.flag({
      help: "Preview with unlimited resistance. Combine with list to see even piles beyond the turn budget.",
      setting: ""
    }),
    noburn: Args.flag({
      help: "Skip automatic KoLmafia mana burning during this visit.",
      setting: ""
    }),
    visit: Args.flag({
      help: "Spend turns collecting piles or diamonds. Without visit, gem collection only prints an estimate.",
      setting: ""
    }),
    minres: Args.number({
      help: "Collect only gem piles with a known requirement at or above this level.",
      setting: ""
    }),
    dump: Args.flag({
      help: "Dumps all known POI into crimbo26_poi_dump.tsv"
    })
  }
);
var elements = ["hot", "cold", "spooky", "stench", "sleaze"];
function selectedElements() {
  if (args.element === void 0) return new Set(elements);
  var names = args.element.split(",").map((name) => name.trim().toLowerCase());
  if (names.some((name) => !elements.includes(name))) {
    throw new Error("Choose one or more elements from " + elements.join(", ") + ".");
  }
  return new Set(names);
}

// src/gamedata/labyrinth.ts
var import_kolmafia2 = require("kolmafia");

// src/gamedata/data.ts
var ELEMENTS = [
  "",
  "physical",
  "hot",
  "cold",
  "stench",
  "spooky",
  "sleaze"
];
var ELEMENT_COLORS = {
  physical: "gray",
  hot: "red",
  cold: "blue",
  stench: "green",
  spooky: "gray",
  sleaze: "purple"
};
var WORDS = {
  all_3: [
    "abattoir",
    "bordello",
    "casino",
    "dungeon",
    "edifice",
    "fortress",
    "gazebo",
    "henge",
    "igloo",
    "jail",
    "kiosk",
    "library",
    "museum",
    "nursery",
    "orphanage",
    "prison",
    "quarry",
    "restaurant",
    "spire",
    "theater",
    "undercroft",
    "vault",
    "windmill",
    "xylophone-Store",
    "yurt",
    "ziggurat"
  ],
  physical_1: [
    "awful",
    "bestial",
    "calamitous",
    "detestable",
    "evil",
    "fiendish",
    "grody",
    "horrible",
    "insufferable",
    "junk-Cluttered",
    "karmic",
    "loathsome",
    "malignant",
    "nasty",
    "obscene",
    "pernicious",
    "quiet",
    "ruined",
    "scary",
    "terrible",
    "uninviting",
    "vexatious",
    "wretched",
    "x-Shaped",
    "yawning",
    "zero-Fun"
  ],
  hot_1: [
    "ashen",
    "blazing",
    "charred",
    "diabolical",
    "exothermic",
    "fiery",
    "gas-Fired",
    "hot",
    "ignited",
    "jungle-Hot",
    "kindled",
    "lava-Soaked",
    "molten",
    "nuclear",
    "overheated",
    "pyroclastic",
    "qibli-Temperature",
    "red-Hot",
    "scalding",
    "tandoori",
    "unquenchable",
    "volcanic",
    "white-Hot",
    "xerothermic",
    "yellow-Hot",
    "zoroastrian"
  ],
  cold_1: [
    "arctic",
    "boreal",
    "chilling",
    "deep-Frozen",
    "endothermic",
    "frigid",
    "glacial",
    "hypothermic",
    "icy",
    "j\xF6kulhlaupian",
    "klondikesque",
    "low-Temperature",
    "mid-Winter",
    "nippy",
    "overcooled",
    "polar",
    "quite-Cold",
    "refrigerated",
    "snowy",
    "tundral",
    "unheated",
    "very-Cold",
    "winter",
    "xenon-Cooled",
    "yakhch\u0101l-Temperature",
    "zero-Degree"
  ],
  stench_1: [
    "acrid",
    "bilious",
    "contaminated",
    "dirty",
    "effluvious",
    "feculent",
    "grody",
    "hurl-Inducing",
    "impure",
    "jungle-Scented",
    "kimchi-Scented",
    "leprous",
    "miasmatic",
    "noisome",
    "odoriferous",
    "putrescent",
    "queasiness-Inducing",
    "rancid",
    "stinking",
    "toxic",
    "unclean",
    "vile",
    "worm-Ridden",
    "xylene-Stinking",
    "yeasty",
    "zoo-Scented"
  ],
  spooky_1: [
    "abandoned",
    "bloodstained",
    "creepy",
    "dreadful",
    "eldritch",
    "frightening",
    "ghoulish",
    "haunted",
    "ill-omened",
    "jinxed",
    "keening",
    "lightless",
    "macabre",
    "nightmarish",
    "ominous",
    "paranormal",
    "quaking",
    "ruined",
    "sinister",
    "terrifying",
    "uncanny",
    "voodoo",
    "witchy",
    "x-Rayed-Bones",
    "yawning",
    "zombie"
  ],
  sleaze_1: [
    "adulterous",
    "burlesque",
    "clandestine",
    "deviant",
    "embarrassing",
    "fetishistic",
    "greasy",
    "hedonistic",
    "indecent",
    "juicy",
    "kinky",
    "lurid",
    "moist",
    "naughty",
    "oleaginous",
    "profane",
    "quasi-Pornographic",
    "raunchy",
    "sordid",
    "tawdry",
    "unwholesome",
    "venal",
    "wanton",
    "x-Rated",
    "yielding",
    "zipperless"
  ],
  physical_2: [
    "angst",
    "blood",
    "culling",
    "demon",
    "evil",
    "flensing",
    "ghoul",
    "horror",
    "injustice",
    "judgment",
    "kitsch",
    "ligament",
    "murder",
    "non-Pleasant",
    "oblivion",
    "prison",
    "quisling's",
    "rending",
    "sacrifice",
    "torture",
    "ugliness",
    "vivisection",
    "wasting",
    "x-Ray",
    "yucky-Looking",
    "zealot's"
  ],
  hot_2: [
    "arson",
    "blaze",
    "conflagration",
    "dutch-Oven",
    "eruption",
    "flame",
    "gasoline",
    "heatstroke",
    "ignition",
    "jet-Fuel",
    "kerosene",
    "lava",
    "magma",
    "napalm",
    "oven",
    "pyre",
    "quicklime",
    "radiation",
    "sauna",
    "thermite",
    "uranium",
    "volcano",
    "woodfire",
    "xylophone-Burning",
    "yule-Log",
    "zinc-Smelting"
  ],
  cold_2: [
    "avalanche",
    "bone-Chilling",
    "cryogenics",
    "dry-Ice",
    "evaporative-Cooling",
    "frost",
    "glacier",
    "hoarfrost",
    "ice",
    "j\xF6kulhlaup",
    "kelvin(0)",
    "leg-Freezing",
    "mistral",
    "numbing",
    "overcooling",
    "permafrost",
    "quick-Freeze",
    "refrigerator",
    "snow",
    "torpor",
    "unwarming",
    "vein-Freezing",
    "winter",
    "xylophone-Chilling",
    "yeti's",
    "zamboni"
  ],
  stench_2: [
    "armpit",
    "belch",
    "crud",
    "dung",
    "effluent",
    "flatus",
    "gunk",
    "halitosis",
    "ichor",
    "jenkem",
    "kitchen-Waste",
    "latrine",
    "manure",
    "nausea",
    "odor",
    "putrefaction",
    "queasiness",
    "rot",
    "stink",
    "trash",
    "urine",
    "vomit",
    "waste",
    "xenocoprophagy",
    "yuckiness",
    "zymurgy"
  ],
  spooky_2: [
    "apparition",
    "bone",
    "corpse",
    "death",
    "evil",
    "funeral",
    "grave",
    "hag's",
    "idolatry",
    "jack-O-Lantern",
    "knucklebone",
    "lich's",
    "mortuary",
    "necromancer's",
    "occult",
    "poltergeist",
    "quiet(Eerily)",
    "revenant's",
    "shadow",
    "terror",
    "undead",
    "vampire's",
    "wraith",
    "xenoglossia",
    "yellowed-Bone",
    "zombie"
  ],
  sleaze_2: [
    "aphrodisiac",
    "butter",
    "courtesan's",
    "debauchery",
    "exploitation",
    "fishnet",
    "grease",
    "hookup",
    "innuendo",
    "jiggle",
    "kissing",
    "lubrication",
    "makeout",
    "nudity",
    "oleomargarine",
    "pomade",
    "quivering",
    "reprobate's",
    "sebum",
    "triglyceride",
    "underwear",
    "va-Va-Va-Voom",
    "waterbed",
    "xenophile's",
    "yak-Butter",
    "zoot-Suit"
  ]
};

// src/gamedata/room.ts
function _classCallCheck2(a, o) {
  if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties2(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey2(o.key), o);
  }
}
function _createClass2(e, r, t) {
  return r && _defineProperties2(e.prototype, r), t && _defineProperties2(e, t), Object.defineProperty(e, "prototype", { writable: false }), e;
}
function _toPropertyKey2(t) {
  var i = _toPrimitive2(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive2(t, e) {
  if ("object" != typeof t && "function" != typeof t || !t) return t;
  for (var i, o, r = _toPrimitive2.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--; ) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
var POI_TYPES = [
  "",
  "???",
  "Meat Mound",
  "Gem Vein",
  "Damned Elf",
  "Sober Demon",
  "Tear in the World",
  "Pile of Gems",
  "Whiteboard",
  "Cardboard Box",
  "Guard Tower",
  "???",
  // Not seen yet
  "Dig Reward",
  // Not seen yet
  "Giant Vein of Gems",
  "Accursed Oven",
  "Tub",
  "Helletype Terminal"
];
var NO_POI = 0;
var Room = /* @__PURE__ */ (function() {
  function Room2(raw) {
    _classCallCheck2(this, Room2);
    this.raw = raw;
  }
  return _createClass2(Room2, [{ key: "id", get: function get() {
    return this.raw[0];
  } }, { key: "x", get: function get() {
    return this.id % 1333 - 666;
  } }, { key: "y", get: function get() {
    return Math.floor(this.id / 1333) - 666;
  } }, { key: "pos", get: function get() {
    return `${this.x},${this.y}`;
  } }, { key: "element", get: function get() {
    return ELEMENTS[this.raw[1] & 7];
  } }, {
    key: "exits",
    get: function get() {
      var exits = this.raw[1] >> 3;
      return ["n", "e", "s", "w"].filter((_, i) => exits & 1 << i).join(",");
    }
    // Same as c26code() on the map
  }, { key: "code", get: function get() {
    var n = this.raw[2];
    return String.fromCharCode(
      97 + Math.floor(n / 676),
      97 + Math.floor(n / 26) % 26,
      97 + n % 26
    );
  } }, { key: "zoneName", get: function get() {
    var n = this.raw[2];
    var words = [
      WORDS[`${this.element}_1`][Math.floor(n / 676)],
      WORDS[`${this.element}_2`][Math.floor(n / 26) % 26],
      WORDS["all_3"][n % 26]
    ];
    return `The ${words.map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`).join(" ")}`;
  } }, { key: "poiType", get: function get() {
    return this.raw[3];
  } }, { key: "customPoiName", get: function get() {
    return this.raw[4];
  } }, { key: "gateTower", get: function get() {
    return this.raw[5];
  } }, { key: "image", get: function get() {
    return this.raw[6];
  } }], [{ key: "idAt", value: function idAt(x, y) {
    return (y + 666) * 1333 + x + 666;
  } }]);
})();

// src/gamedata/labyrinth.ts
function _toConsumableArray2(r) {
  var a = _iterableToArray2(r);
  return a === r ? _arrayLikeToArray2(r) : a || _unsupportedIterableToArray2(r) || _nonIterableSpread2();
}
function _nonIterableSpread2() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArray2(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done; ) o.push(t.value);
    return o;
  }
}
function _createForOfIteratorHelper2(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray2(r)) || t && r && "number" == typeof r.length) {
      e && (r = e);
      var _n = 0, F = function F2() {
      };
      return { s: F, n: function n() {
        return _n >= r.length ? { done: true } : { done: false, value: r[_n++] };
      }, e: function e2(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, i = false;
  return { s: function s() {
    e = e.call(r);
  }, n: function n() {
    var r2 = e.next();
    return a = r2.done, r2;
  }, e: function e2(r2) {
    i = true, o = r2;
  }, f: function f() {
    try {
      if (!a) {
        var r2 = e.return;
        if (null != r2 && (r2 = r2.call(e), Object(r2) !== r2)) throw TypeError("iterator result is not an object");
      }
    } finally {
      if (i) throw o;
    }
  } };
}
function _unsupportedIterableToArray2(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray2(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray2(r, a) : void 0;
  }
}
function _arrayLikeToArray2(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _classCallCheck3(a, o) {
  if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties3(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey3(o.key), o);
  }
}
function _createClass3(e, r, t) {
  return r && _defineProperties3(e.prototype, r), t && _defineProperties3(e, t), Object.defineProperty(e, "prototype", { writable: false }), e;
}
function _defineProperty2(e, r, t) {
  return (r = _toPropertyKey3(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey3(t) {
  var i = _toPrimitive3(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive3(t, e) {
  if ("object" != typeof t && "function" != typeof t || !t) return t;
  for (var i, o, r = _toPrimitive3.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--; ) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
var ROOMS_FILE = "crimbo26_rooms.txt";
var STATE_FILE = "crimbo26_state.json";
var Labyrinth = /* @__PURE__ */ (function() {
  function Labyrinth2() {
    _classCallCheck3(this, Labyrinth2);
    _defineProperty2(
      this,
      "rooms",
      /* @__PURE__ */ new Map()
    );
    _defineProperty2(
      this,
      "protos",
      {}
    );
    _defineProperty2(
      this,
      "towers",
      {}
    );
    _defineProperty2(
      this,
      "used",
      []
    );
    _defineProperty2(
      this,
      "seq",
      0
    );
  }
  return _createClass3(Labyrinth2, [{ key: "load", value: function load() {
    this.loadFiles();
    this.fetchUpdates();
  } }, { key: "loadFiles", value: function loadFiles() {
    var _iterator = _createForOfIteratorHelper2(
      (0, import_kolmafia2.fileToBuffer)(ROOMS_FILE).split("\n")
    ), _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done; ) {
        var line = _step.value;
        if (line === "") {
          continue;
        }
        var raw = JSON.parse(line);
        this.rooms.set(raw[0], new Room(raw));
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    var state = (0, import_kolmafia2.fileToBuffer)(STATE_FILE);
    if (state !== "" && this.rooms.size > 0) {
      var json = JSON.parse(state);
      this.seq = json.seq;
      this.protos = json.protos;
    }
  } }, { key: "fetchUpdates", value: function fetchUpdates() {
    var more = true;
    while (more) {
      var json = JSON.parse(
        (0, import_kolmafia2.visitUrl)(`crimbo26.php?action=updates&since=${this.seq}`, false)
      );
      var newLines = "";
      for (var _i = 0, _arr = json.rooms; _i < _arr.length; _i++) {
        var raw = _arr[_i];
        this.rooms.set(raw[0], new Room(raw));
        newLines += `${JSON.stringify(raw)}
`;
      }
      (0, import_kolmafia2.appendBufferToFile)(newLines, ROOMS_FILE);
      Object.assign(this.protos, json.protos);
      this.seq = json.seq;
      this.towers = json.towers ?? this.towers;
      if (json.spent || json.towersused) {
        this.used = [].concat(_toConsumableArray2(json.spent ?? []), _toConsumableArray2(json.towersused ?? []));
      }
      more = json.more;
      (0, import_kolmafia2.bufferToFile)(
        JSON.stringify({ seq: this.seq, protos: this.protos }),
        STATE_FILE
      );
    }
  } }, { key: "sortedRooms", value: function sortedRooms() {
    var distance = (r) => r.x * r.x + r.y * r.y;
    return _toConsumableArray2(this.rooms.values()).sort((a, b) => distance(b) - distance(a));
  } }, { key: "isDiamondVein", value: function isDiamondVein(room) {
    return room.poiType === 3 && Number.isInteger(room.raw[1]) && room.element === "physical" && !this.isLocked(room) && !this.isUsed(room);
  } }, { key: "poiName", value: function poiName(room) {
    var _this$protos$room$poi;
    if (room.poiType === 0) {
      return "";
    }
    var name = room.customPoiName || ((_this$protos$room$poi = this.protos[room.poiType]) === null || _this$protos$room$poi === void 0 ? void 0 : _this$protos$room$poi.n) || "";
    if (Number(room.poiType) !== 7 && !/pile/i.test(name)) return name;
    var plain = name.replace(/<[^>]*>|&nbsp;|&#160;/gi, " ").replace(/\s+/g, " ").trim();
    if (Number(room.poiType) === 7 && (!plain || /^(?:a |the )?pile of gems$/i.test(plain))) {
      var element = room.element;
      if (element && element !== "physical") {
        return "Pile of " + element.charAt(0).toUpperCase() + element.slice(1) + " Gems";
      }
    }
    return plain;
  } }, { key: "isLocked", value: function isLocked(room) {
    var tower = room.gateTower;
    while (tower && this.towers[tower]) {
      if (!this.towers[tower][1]) {
        return true;
      }
      tower = this.towers[tower][0];
    }
    return false;
  } }, { key: "isUsed", value: function isUsed(room) {
    return this.used.includes(room.id);
  } }]);
})();

// src/turns.ts
var import_kolmafia3 = require("kolmafia");
var stopAtTurn = Infinity;
var keepAdvs = 0;
function setTurnLimit(turns) {
  stopAtTurn = Infinity;
  keepAdvs = 0;
  if (turns === void 0) {
    return;
  }
  if (turns < 0) {
    keepAdvs = -turns;
  } else {
    stopAtTurn = (0, import_kolmafia3.myTurncount)() + turns;
  }
}
function reachedTurnLimit() {
  return (0, import_kolmafia3.myTurncount)() >= stopAtTurn || (0, import_kolmafia3.myAdventures)() <= keepAdvs;
}
function turnBudget() {
  return Math.max(0, Math.min((0, import_kolmafia3.myAdventures)() - keepAdvs, stopAtTurn - (0, import_kolmafia3.myTurncount)()));
}

// src/veins.ts
var import_kolmafia4 = require("kolmafia");
function _slicedToArray(r, e) {
  return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray3(r, e) || _nonIterableRest();
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r;
  if (null != t) {
    var e, n, i, a, o = [], u = true, f = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        u = false;
      } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = true) ;
    } catch (r2) {
      f = true, n = r2;
    } finally {
      try {
        if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return;
      } finally {
        if (f) throw n;
      }
    }
    return o;
  }
}
function ownKeys2(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys2(Object(t), true).forEach(function(r2) {
      _defineProperty3(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys2(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _defineProperty3(e, r, t) {
  return (r = _toPropertyKey4(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey4(t) {
  var i = _toPrimitive4(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive4(t, e) {
  if ("object" != typeof t && "function" != typeof t || !t) return t;
  for (var i, o, r = _toPrimitive4.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--; ) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function _toConsumableArray3(r) {
  var a = _iterableToArray3(r);
  return a === r ? _arrayLikeToArray3(r) : a || _unsupportedIterableToArray3(r) || _nonIterableSpread3();
}
function _nonIterableSpread3() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArray3(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done; ) o.push(t.value);
    return o;
  }
}
function _createForOfIteratorHelper3(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray3(r)) || t && r && "number" == typeof r.length) {
      e && (r = e);
      var _n = 0, F = function F2() {
      };
      return { s: F, n: function n() {
        return _n >= r.length ? { done: true } : { done: false, value: r[_n++] };
      }, e: function e2(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, i = false;
  return { s: function s() {
    e = e.call(r);
  }, n: function n() {
    var r2 = e.next();
    return a = r2.done, r2;
  }, e: function e2(r2) {
    i = true, o = r2;
  }, f: function f() {
    try {
      if (!a) {
        var r2 = e.return;
        if (null != r2 && (r2 = r2.call(e), Object(r2) !== r2)) throw TypeError("iterator result is not an object");
      }
    } finally {
      if (i) throw o;
    }
  } };
}
function _unsupportedIterableToArray3(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray3(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray3(r, a) : void 0;
  }
}
function _arrayLikeToArray3(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
var FILE = "crimbo26_vein_results.tsv";
var HEADER = "x	y	distance	element	weapon	offhand	familiar	famItem	hat	pants	chiselsBefore	chiselsAfter	diamonds	turns	otherDrops	status";
var MIN_SAMPLES = 30;
var BASELINE = 4.5;
function add(group, key2, n) {
  var row = group.get(key2) ?? { count: 0, total: 0, low: n, high: n };
  row.count++;
  row.total += n;
  row.low = Math.min(row.low, n);
  row.high = Math.max(row.high, n);
  group.set(key2, row);
}
function summary(row) {
  return row.count + " veins, " + row.total + " diamonds, " + (row.total / row.count).toFixed(2) + " per turn (range " + row.low + "-" + row.high + ")";
}
function key(fields2) {
  return fields2.slice(4, 10).join(" / ") + (Number(fields2[10]) > 0 ? " / chisel" : " / no chisel");
}
function readVeins() {
  var show = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : false;
  var history = /* @__PURE__ */ new Map();
  var distances = /* @__PURE__ */ new Map();
  var raw = (0, import_kolmafia4.fileToBuffer)(FILE);
  if (raw && raw.split("\n", 1)[0].trim() !== HEADER) throw new Error("Unexpected columns in " + FILE);
  var _iterator = _createForOfIteratorHelper3(
    raw.split("\n").slice(1)
  ), _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      var line = _step.value;
      var _fields = line.trim().split("	");
      var n = Number(_fields[12]);
      if (_fields.length !== 16 || _fields[15] !== "ok" || _fields[3] !== "physical" || _fields[13] !== "1" || !Number.isSafeInteger(n) || n <= 0) continue;
      add(history, key(_fields), n);
      if (show) {
        var start = Math.floor(Number(_fields[2]) / 100) * 100;
        add(distances, start + " to <" + (start + 100), n);
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  if (show) {
    if (!history.size) (0, import_kolmafia4.print)("No verified diamond vein results yet.");
    history.forEach((row, name) => (0, import_kolmafia4.print)(name + ": " + summary(row)));
    distances.forEach((row, band) => (0, import_kolmafia4.print)("Distance " + band + " (all gear): " + summary(row)));
  }
  return { history, headerNeeded: !raw, session: /* @__PURE__ */ new Map() };
}
function gear() {
  return {
    main: (0, import_kolmafia4.equippedItem)(import_kolmafia4.Slot.get("weapon")),
    off: (0, import_kolmafia4.equippedItem)(import_kolmafia4.Slot.get("off-hand")),
    fam: (0, import_kolmafia4.myFamiliar)(),
    held: (0, import_kolmafia4.equippedItem)(import_kolmafia4.Slot.get("familiar"))
  };
}
function fields(plan) {
  return [
    plan.main,
    plan.off,
    plan.fam,
    plan.held,
    (0, import_kolmafia4.equippedItem)(import_kolmafia4.Slot.get("hat")),
    (0, import_kolmafia4.equippedItem)(import_kolmafia4.Slot.get("pants")),
    (0, import_kolmafia4.itemAmount)(import_kolmafia4.Item.get("infernal chisel"))
  ].map(String);
}
function describe(plan) {
  return fields(plan).slice(0, 4).join(" / ");
}
function estimate(log, plan) {
  var row = log.history.get(key(["", "", "", ""].concat(_toConsumableArray3(fields(plan)))));
  return row && row.count >= MIN_SAMPLES ? row.total / row.count : BASELINE;
}
function chooseGear(stack, log) {
  var old = gear();
  var none = import_kolmafia4.Item.get("none");
  var base = import_kolmafia4.Item.get("7-Foot Dwarven mattock");
  var tools = [base, import_kolmafia4.Item.get("Mer-kin digpick"), import_kolmafia4.Item.get("dwarvish war mattock")];
  var plans = [];
  if (!stack) {
    var main2 = tools.find((tool) => old.main === tool || ((0, import_kolmafia4.itemAmount)(tool) > 0 || old.off === tool) && (0, import_kolmafia4.canEquip)(tool));
    return main2 ? _objectSpread2(_objectSpread2({}, old), {}, { main: main2, off: none }) : null;
  }
  var hand = import_kolmafia4.Familiar.get("Disembodied Hand");
  var useHand = (0, import_kolmafia4.haveFamiliar)(hand);
  var handItem = useHand ? (0, import_kolmafia4.familiarEquippedEquipment)(hand) : none;
  var dual = (0, import_kolmafia4.haveSkill)(import_kolmafia4.Skill.get("Double-Fisted Skull Smashing"));
  var copies = (tool) => (0, import_kolmafia4.itemAmount)(tool) + [old.main, old.off, handItem].filter((i) => i === tool).length;
  var oneHanded = tools.filter((item) => copies(item) > 0 && (0, import_kolmafia4.weaponHands)(item) === 1);
  for (var _i = 0, _tools = tools; _i < _tools.length; _i++) {
    var _main = _tools[_i];
    if (!copies(_main) || !(0, import_kolmafia4.canEquip)(_main)) continue;
    var offhands = dual && (0, import_kolmafia4.weaponHands)(_main) === 1 ? oneHanded.filter((i) => (0, import_kolmafia4.canEquip)(i)) : [];
    var handTools = useHand ? oneHanded.filter((i) => (0, import_kolmafia4.canEquip)(hand, i)) : [];
    for (var _i2 = 0, _arr = [none].concat(_toConsumableArray3(offhands)); _i2 < _arr.length; _i2++) {
      var off = _arr[_i2];
      var _loop = function _loop2() {
        var extra = _arr2[_i3];
        var fam = extra === none ? old.fam : hand;
        var held = extra === none ? old.held : extra;
        var required = [_main, off, useHand && fam === hand ? held : handItem];
        if (tools.some((i) => required.filter((j) => i === j).length > copies(i))) return 1;
        plans.push({ main: _main, off, fam, held });
      };
      for (var _i3 = 0, _arr2 = [none].concat(_toConsumableArray3(handTools)); _i3 < _arr2.length; _i3++) {
        if (_loop()) continue;
      }
    }
  }
  var score = (p) => [p.main, p.off, p.fam === hand ? p.held : none].filter((item) => tools.includes(item)).length;
  plans.sort((a, b) => estimate(log, b) - estimate(log, a) || score(b) - score(a));
  return plans[0] ?? null;
}
function put(slot, item) {
  if ((0, import_kolmafia4.equippedItem)(slot) === item) return;
  if (item !== import_kolmafia4.Item.get("none") && !(0, import_kolmafia4.itemAmount)(item)) throw new Error("Missing " + item + " in inventory.");
  if (!(0, import_kolmafia4.equip)(slot, item) || (0, import_kolmafia4.equippedItem)(slot) !== item) throw new Error("Could not equip " + item + " in " + slot);
}
function verifyGear(plan) {
  var now = gear();
  if (now.main !== plan.main || now.off !== plan.off || now.fam !== plan.fam || now.held !== plan.held) {
    throw new Error("Vein equipment changed. Stopping before spending another turn.");
  }
}
function withGear(plan, run) {
  var old = gear();
  var main2 = import_kolmafia4.Slot.get("weapon"), off = import_kolmafia4.Slot.get("off-hand"), familiar = import_kolmafia4.Slot.get("familiar");
  var none = import_kolmafia4.Item.get("none");
  var previous = old.fam === plan.fam ? old.held : (0, import_kolmafia4.familiarEquippedEquipment)(plan.fam);
  var restore = (fn) => {
    try {
      fn();
    } catch (error) {
      (0, import_kolmafia4.print)("Equipment restoration failed: " + error, "red");
    }
  };
  try {
    if (old.off !== plan.off) put(off, none);
    put(main2, plan.main);
    put(off, plan.off);
    if ((0, import_kolmafia4.myFamiliar)() !== plan.fam && !(0, import_kolmafia4.useFamiliar)(plan.fam)) throw new Error("Cannot use " + plan.fam);
    put(familiar, plan.held);
    verifyGear(plan);
    run();
  } finally {
    if ((0, import_kolmafia4.myFamiliar)() === plan.fam) restore(() => put(familiar, previous));
    if ((0, import_kolmafia4.myFamiliar)() !== old.fam) restore(() => {
      if (!(0, import_kolmafia4.useFamiliar)(old.fam)) throw new Error("Cannot restore " + old.fam);
    });
    if ((0, import_kolmafia4.myFamiliar)() === old.fam) restore(() => put(familiar, old.held));
    if ((0, import_kolmafia4.equippedItem)(off) !== old.off) restore(() => put(off, none));
    restore(() => put(main2, old.main));
    restore(() => put(off, old.off));
    restore(() => verifyGear(old));
  }
}
function recordVein(log, x, y, collect) {
  var items = ["Hell diamond", "Hell ruby", "Hell sapphire", "Hell emerald", "Hell hematite", "Hell amethyst"].map((name) => import_kolmafia4.Item.get(name));
  var before = items.map((item) => (0, import_kolmafia4.itemAmount)(item));
  var row = [String(x), String(y), String(Math.hypot(x, y)), "physical"].concat(_toConsumableArray3(fields(gear())));
  var turn = (0, import_kolmafia4.myTurncount)();
  var result = collect();
  var spent = (0, import_kolmafia4.myTurncount)() - turn;
  var delta = items.map((item, i) => (0, import_kolmafia4.itemAmount)(item) - before[i]);
  var status = delta.slice(1).some((n) => n > 0) ? "elemental" : spent !== 1 ? "turn-cost" : delta[0] <= 0 ? "no-diamonds" : "ok";
  var drops = Object.entries((0, import_kolmafia4.extractItems)(result)).filter((_ref) => {
    var _ref2 = _slicedToArray(_ref, 1), name = _ref2[0];
    return name !== "Hell diamond";
  });
  var line = [].concat(_toConsumableArray3(row), [(0, import_kolmafia4.itemAmount)(import_kolmafia4.Item.get("infernal chisel")), delta[0], spent, JSON.stringify(drops), status]).join("	");
  if (!(0, import_kolmafia4.appendBufferToFile)((log.headerNeeded ? HEADER + "\n" : "") + line + "\n", FILE)) {
    throw new Error("Cannot append to " + FILE);
  }
  log.headerNeeded = false;
  if (status !== "ok") throw new Error("Unexpected vein at " + x + "," + y + ": " + status + ". Check " + FILE);
  add(log.session, "all", delta[0]);
}
function reportVeins(log) {
  var row = log.session.get("all");
  if (row) (0, import_kolmafia4.print)("Verified this run: " + summary(row), "blue");
}

// src/actions/poi.ts
var import_kolmafia13 = require("kolmafia");

// src/actions/mana.ts
var import_kolmafia5 = require("kolmafia");
function burnExcessMp() {
  if (!args.visit || args.noburn || (0, import_kolmafia5.handlingChoice)() || (0, import_kolmafia5.currentRound)() > 0) return;
  var threshold = parseFloat((0, import_kolmafia5.getProperty)("manaBurningThreshold"));
  var trigger = parseFloat((0, import_kolmafia5.getProperty)("manaBurningTrigger"));
  var recovery = parseFloat((0, import_kolmafia5.getProperty)("mpAutoRecovery"));
  var max = (0, import_kolmafia5.myMaxmp)();
  if (!(threshold >= 0) || !(max > 0) || !((0, import_kolmafia5.myMp)() >= Math.floor(trigger * max))) return;
  var minimum = Math.floor(Math.max(threshold, recovery) * max) + 1;
  if (!((0, import_kolmafia5.myMp)() > minimum)) return;
  var overrides = {
    hpAutoRecovery: "-0.05",
    recoveryScript: "",
    removeMalignantEffects: "false",
    lastChanceBurn: ""
  };
  var saved = {};
  try {
    Object.keys(overrides).forEach((key2) => {
      var old = (0, import_kolmafia5.getProperty)(key2);
      if (old !== overrides[key2]) {
        saved[key2] = old;
        (0, import_kolmafia5.setProperty)(key2, overrides[key2]);
      }
    });
    if (!(0, import_kolmafia5.cliExecute)("burn extra")) {
      throw new Error("KoLmafia mana burning failed. Stopping before the next visit.");
    }
  } finally {
    Object.keys(saved).forEach((key2) => (0, import_kolmafia5.setProperty)(key2, saved[key2]));
  }
}

// src/actions/piles.ts
var import_kolmafia6 = require("kolmafia");
function ownKeys3(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread3(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys3(Object(t), true).forEach(function(r2) {
      _defineProperty4(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys3(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _defineProperty4(e, r, t) {
  return (r = _toPropertyKey5(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey5(t) {
  var i = _toPrimitive5(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive5(t, e) {
  if ("object" != typeof t && "function" != typeof t || !t) return t;
  for (var i, o, r = _toPrimitive5.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--; ) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function _createForOfIteratorHelper4(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray4(r)) || t && r && "number" == typeof r.length) {
      e && (r = e);
      var _n = 0, F = function F2() {
      };
      return { s: F, n: function n() {
        return _n >= r.length ? { done: true } : { done: false, value: r[_n++] };
      }, e: function e2(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, i = false;
  return { s: function s() {
    e = e.call(r);
  }, n: function n() {
    var r2 = e.next();
    return a = r2.done, r2;
  }, e: function e2(r2) {
    i = true, o = r2;
  }, f: function f() {
    try {
      if (!a) {
        var r2 = e.return;
        if (null != r2 && (r2 = r2.call(e), Object(r2) !== r2)) throw TypeError("iterator result is not an object");
      }
    } finally {
      if (i) throw o;
    }
  } };
}
function _unsupportedIterableToArray4(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray4(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray4(r, a) : void 0;
  }
}
function _arrayLikeToArray4(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
var resistanceFile = "crimbo26_resistance.json";
function pileKey(map, room) {
  return room.pos + " " + map.poiName(room);
}
function isPile(map, room) {
  return room.poiType === 7 && /\bpile of (hot|cold|spooky|stench|sleaze) gems\b/i.test(map.poiName(room));
}
function readRequirements() {
  var raw = (0, import_kolmafia6.fileToBuffer)(resistanceFile);
  if (!raw) return {};
  var cache = JSON.parse(raw);
  if (!cache || typeof cache !== "object" || Array.isArray(cache)) {
    throw new Error("Invalid " + resistanceFile);
  }
  return cache;
}
function requirement(cache, key2) {
  var value = cache[key2];
  return Number.isInteger(value) && value >= 0 ? value : -1;
}
function parseRequirement(page, name) {
  var plain = page.replace(/<[^>]*>|&nbsp;|&#160;/gi, " ");
  var match = plain.match(/\brequires?\s+(\d+)\s+(hot|cold|spooky|stench|sleaze)\s+resistance\b/i);
  if (!match || !name.toLowerCase().includes(match[2].toLowerCase())) return -1;
  return Number(match[1]);
}
function scanPiles(map, elements2) {
  if ((0, import_kolmafia6.handlingChoice)() || (0, import_kolmafia6.currentRound)() > 0) {
    throw new Error("Finish your current choice or fight before scanning.");
  }
  var local = readRequirements();
  var turns = (0, import_kolmafia6.myTurncount)();
  var adventures = (0, import_kolmafia6.myAdventures)();
  var found = 0;
  var cached = 0;
  var unknown = 0;
  var rooms = map.sortedRooms();
  var piles = rooms.filter((room2) => elements2.has(room2.element) && isPile(map, room2));
  var unused = piles.filter((room2) => !map.isUsed(room2));
  var available = unused.filter((room2) => !map.isLocked(room2));
  var cache = withShared(map, local, available);
  (0, import_kolmafia6.print)("Map: " + rooms.length + " rooms, " + piles.length + " gem piles, " + (piles.length - unused.length) + " used, " + (unused.length - available.length) + " locked, " + available.length + " to check.");
  if (!piles.length) {
    var examples = rooms.filter((room2) => /gem|pile/i.test(map.poiName(room2))).slice(0, 5).map((room2) => room2.poiType + " " + map.poiName(room2));
    (0, import_kolmafia6.print)("No gem piles recognized. Gem-related POIs: " + (examples.join(", ") || "none"), "red");
    return;
  }
  var _iterator = _createForOfIteratorHelper4(
    available
  ), _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      var room = _step.value;
      var key2 = pileKey(map, room);
      var level = requirement(cache, key2);
      if (level >= 0) {
        cached++;
        (0, import_kolmafia6.print)(key2 + " requires " + level + (key2 in local ? " (cached)" : " (shared)"), ELEMENT_COLORS[room.element]);
        continue;
      }
      try {
        var page = (0, import_kolmafia6.visitUrl)("crimbo26.php?action=poi&pos=" + room.pos, false);
        level = parseRequirement(page, map.poiName(room));
      } finally {
        (0, import_kolmafia6.visitUrl)("crimbo26.php?action=leave", false);
      }
      if ((0, import_kolmafia6.myTurncount)() !== turns || (0, import_kolmafia6.myAdventures)() !== adventures) {
        throw new Error("Turn or adventure count changed at " + key2 + ". Stopping scan.");
      }
      if ((0, import_kolmafia6.handlingChoice)() || (0, import_kolmafia6.currentRound)() > 0) {
        throw new Error("Still in a choice or fight at " + key2 + ". Stopping scan.");
      }
      if (level < 0) {
        unknown++;
        (0, import_kolmafia6.print)(key2 + " requirement unknown. Retry with lower resistance.", ELEMENT_COLORS[room.element]);
        continue;
      }
      remember(local, key2, level);
      found++;
      (0, import_kolmafia6.print)(key2 + " requires " + level, ELEMENT_COLORS[room.element]);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  (0, import_kolmafia6.print)("Gem piles: " + found + " new, " + cached + " cached, " + unknown + " unknown.");
}
function remember(local, key2, level) {
  local[key2] = level;
  if (!(0, import_kolmafia6.bufferToFile)(JSON.stringify(local), resistanceFile)) {
    throw new Error("Could not save " + resistanceFile);
  }
}
function withShared(map, local, rooms) {
  if (!args.fetch || args.nofetch) return local;
  var missing = /* @__PURE__ */ new Map();
  var _iterator2 = _createForOfIteratorHelper4(
    rooms
  ), _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
      var room = _step2.value;
      var _key = pileKey(map, room);
      if (isPile(map, room) && requirement(local, _key) < 0) missing.set(room.pos, _key);
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  if (missing.size <= 2) return local;
  var cache = _objectSpread3({}, local);
  try {
    var _JSON$parse = JSON.parse((0, import_kolmafia6.visitUrl)("https://crimbo26.lib.co.nz/piles.json", false)), piles = _JSON$parse.piles;
    if (!Array.isArray(piles)) throw new Error("Malformed pile data");
    var count = 0;
    var _iterator3 = _createForOfIteratorHelper4(
      piles
    ), _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
        var pile = _step3.value;
        if (!pile || ![pile.x, pile.y, pile.resist].every(Number.isSafeInteger) || pile.resist < 0) continue;
        var key2 = missing.get(pile.x + "," + pile.y);
        if (key2 && requirement(cache, key2) < 0) {
          cache[key2] = pile.resist;
          count++;
        }
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    (0, import_kolmafia6.print)("Using " + count + " shared pile requirements for this run.");
    return cache;
  } catch (_unused) {
    (0, import_kolmafia6.print)("Shared pile data unavailable. Using local requirements.", "red");
    return local;
  }
}

// src/actions/preview.ts
var import_kolmafia7 = require("kolmafia");
function printStop(map, room, cache, label) {
  var line = label + " (" + room.pos + ") " + map.poiName(room) + " [" + room.element + "]";
  var pile = isPile(map, room);
  if (pile) {
    var level = requirement(cache, pileKey(map, room));
    line += level < 0 ? " | requirement unknown" : " | requires " + level + " | ~" + 2 * level + " gems";
  }
  if (pile) (0, import_kolmafia7.print)(line, ELEMENT_COLORS[room.element]);
  else
    (0, import_kolmafia7.print)(line);
}
function orderedTargets(map, piles, cache) {
  var rank = (room) => requirement(cache, pileKey(map, room));
  piles.sort((a, b) => rank(b) - rank(a) || a.element.localeCompare(b.element));
  if (!args.visit) {
    estimatePiles(map, piles, cache);
    return [];
  }
  if (args.minres !== void 0) {
    var minimum = args.minres;
    var selected = piles.filter((room) => rank(room) >= minimum);
    (0, import_kolmafia7.print)("Matching gem piles: " + selected.length + " of " + piles.length);
    return selected;
  }
  return piles;
}
function estimatePiles(map, piles, cache) {
  var unlimited = args.maxres || args.list && !args.currentres;
  var elements2 = ["Hot", "Cold", "Spooky", "Stench", "Sleaze"];
  var totals = elements2.map((element) => ({
    element,
    resistance: (0, import_kolmafia7.numericModifier)(element + " Resistance"),
    gems: 0,
    turns: 0,
    highest: -1
  }));
  var budget = turnBudget();
  var turns = 0;
  var gems = 0;
  var unknown = 0;
  var blocked = 0;
  var below = 0;
  var over = 0;
  piles.forEach((room) => {
    var level = requirement(cache, pileKey(map, room));
    var name = map.poiName(room).toLowerCase();
    var row = totals.find((entry) => name.includes(entry.element.toLowerCase() + " gems"));
    if (level < 0 || !row) {
      unknown++;
      if (args.list && !args.currentres && args.minres === void 0) printStop(map, room, cache, "Unestimated");
      return;
    }
    if (args.minres !== void 0 && level < args.minres) {
      below++;
      return;
    }
    row.highest = Math.max(row.highest, level);
    if (!unlimited && row.resistance < level) {
      blocked++;
    } else if (turns >= budget) {
      over++;
      if (args.list && unlimited) printStop(map, room, cache, "Beyond budget");
    } else {
      if (args.list) printStop(map, room, cache, "Planned #" + (turns + 1));
      row.gems += 2 * level;
      row.turns++;
      turns++;
      gems += 2 * level;
    }
  });
  (0, import_kolmafia7.print)("Estimate only: 2 gems per required resistance, 1 turn per pile. " + (unlimited ? "Assuming unlimited resistance." : "Current gear and buffs."), "blue");
  var turnText = (n) => n + (n === 1 ? " turn" : " turns");
  totals.forEach((row) => {
    var peak = args.list || unlimited ? ", highest known " + (row.highest < 0 ? "n/a" : row.highest) : "";
    (0, import_kolmafia7.print)(
      row.element + " (res " + row.resistance + peak + "): " + row.gems + " gems, " + turnText(row.turns),
      ELEMENT_COLORS[row.element.toLowerCase()]
    );
  });
  (0, import_kolmafia7.print)("Estimated total: " + gems + " gems, " + turnText(turns) + ". No turns spent.", "blue");
  (0, import_kolmafia7.print)("Excluded: " + below + " below minres, " + blocked + " need more resistance, " + over + " beyond turn budget, " + unknown + " unknown.");
  if (unknown) {
    (0, import_kolmafia7.print)("Run crimbohell scan to fill missing requirements. Use minres=0 to skip unknowns when visiting.", "red");
  }
  (0, import_kolmafia7.print)("Use visit to collect with actual resistance.");
}

// src/actions/resistance.ts
var import_kolmafia12 = require("kolmafia");

// node_modules/libram/dist/lib.js
var import_kolmafia10 = require("kolmafia");

// node_modules/libram/dist/logger.js
var import_kolmafia8 = require("kolmafia");
function _classCallCheck4(a, o) {
  if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties4(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey6(o.key), o);
  }
}
function _createClass4(e, r, t) {
  return r && _defineProperties4(e.prototype, r), t && _defineProperties4(e, t), Object.defineProperty(e, "prototype", { writable: false }), e;
}
function _defineProperty5(e, r, t) {
  return (r = _toPropertyKey6(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey6(t) {
  var i = _toPrimitive6(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive6(t, e) {
  if ("object" != typeof t && "function" != typeof t || !t) return t;
  for (var i, o, r = _toPrimitive6.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--; ) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
var LogLevels;
(function(LogLevels2) {
  LogLevels2[LogLevels2["NONE"] = 0] = "NONE";
  LogLevels2[LogLevels2["ERROR"] = 1] = "ERROR";
  LogLevels2[LogLevels2["WARNING"] = 2] = "WARNING";
  LogLevels2[LogLevels2["INFO"] = 3] = "INFO";
  LogLevels2[LogLevels2["DEBUG"] = 4] = "DEBUG";
})(LogLevels || (LogLevels = {}));
var defaultHandlers = {
  [LogLevels.INFO]: (message) => {
    (0, import_kolmafia8.printHtml)(`<b>[Libram Info]</b> ${message}`);
    (0, import_kolmafia8.logprint)(`[Libram] ${message}`);
    return;
  },
  [LogLevels.WARNING]: (message) => {
    (0, import_kolmafia8.printHtml)(`<span style="background: orange; color: white;"><b>[Libram Warning]</b> ${message}</span>`);
    (0, import_kolmafia8.logprint)(`[Libram] ${message}`);
    return;
  },
  [LogLevels.ERROR]: (error) => {
    (0, import_kolmafia8.printHtml)(`<span style="background: red; color: white;"><b>[Libram Error]</b> ${error.toString()}</span>`);
    (0, import_kolmafia8.logprint)(`[Libram] ${error}`);
    return;
  },
  [LogLevels.DEBUG]: (message) => {
    (0, import_kolmafia8.printHtml)(`<span style="background: red; color: white;"><b>[Libram Debug]</b> ${message}</span>`);
    (0, import_kolmafia8.logprint)(`[Libram] ${message}`);
    return;
  }
};
var Logger = /* @__PURE__ */ (function() {
  function Logger2() {
    _classCallCheck4(this, Logger2);
    _defineProperty5(
      this,
      "handlers",
      defaultHandlers
    );
  }
  return _createClass4(Logger2, [{ key: "level", get: function get() {
    return Logger2.currentLevel;
  } }, { key: "setLevel", value: function setLevel(level) {
    Logger2.currentLevel = level;
  } }, {
    key: "setHandler",
    value: function setHandler(level, callback) {
      this.handlers[level] = callback;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  }, { key: "log", value: function log(level, message) {
    if (this.level >= level)
      this.handlers[level](message);
  } }, { key: "info", value: function info(message) {
    this.log(LogLevels.INFO, message);
  } }, { key: "warning", value: function warning(message) {
    this.log(LogLevels.WARNING, message);
  } }, { key: "error", value: function error(message) {
    this.log(LogLevels.ERROR, message);
  } }, { key: "debug", value: function debug(message) {
    this.log(LogLevels.DEBUG, message);
  } }]);
})();
_defineProperty5(Logger, "currentLevel", LogLevels.ERROR);
var logger_default = new Logger();

// node_modules/libram/dist/template-string.js
var import_kolmafia9 = require("kolmafia");

// node_modules/libram/dist/utils.js
function _createForOfIteratorHelper5(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray5(r)) || t && r && "number" == typeof r.length) {
      e && (r = e);
      var _n = 0, F = function F2() {
      };
      return { s: F, n: function n() {
        return _n >= r.length ? { done: true } : { done: false, value: r[_n++] };
      }, e: function e2(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, i = false;
  return { s: function s() {
    e = e.call(r);
  }, n: function n() {
    var r2 = e.next();
    return a = r2.done, r2;
  }, e: function e2(r2) {
    i = true, o = r2;
  }, f: function f() {
    try {
      if (!a) {
        var r2 = e.return;
        if (null != r2 && (r2 = r2.call(e), Object(r2) !== r2)) throw TypeError("iterator result is not an object");
      }
    } finally {
      if (i) throw o;
    }
  } };
}
function _toConsumableArray4(r) {
  var a = _iterableToArray4(r);
  return a === r ? _arrayLikeToArray5(r) : a || _unsupportedIterableToArray5(r) || _nonIterableSpread4();
}
function _nonIterableSpread4() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray5(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray5(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray5(r, a) : void 0;
  }
}
function _iterableToArray4(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done; ) o.push(t.value);
    return o;
  }
}
function _arrayLikeToArray5(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function setEqual(a, b) {
  var sortedA = _toConsumableArray4(a).sort();
  var sortedB = _toConsumableArray4(b).sort();
  return a.length === b.length && sortedA.every((item, index) => item === sortedB[index]);
}
function splitByCommasWithEscapes(str) {
  var returnValue = [];
  var ignoreNext = false;
  var currentString = "";
  var _iterator2 = _createForOfIteratorHelper5(
    str.split("")
  ), _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
      var char = _step2.value;
      if (char === "\\") {
        ignoreNext = true;
      } else {
        if (char == "," && !ignoreNext) {
          returnValue.push(currentString.trim());
          currentString = "";
        } else {
          currentString += char;
        }
        ignoreNext = false;
      }
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  returnValue.push(currentString.trim());
  return returnValue;
}
function undelay(delayedObject) {
  for (var _len2 = arguments.length, args2 = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
    args2[_key2 - 1] = arguments[_key2];
  }
  return typeof delayedObject === "function" ? delayedObject.apply(void 0, args2) : delayedObject;
}
function makeByXFunction(source) {
  return function(options, alternateSource) {
    var val = undelay(alternateSource ?? source);
    if ("default" in options)
      return options[val] ?? options.default;
    return options[val];
  };
}

// node_modules/libram/dist/template-string.js
var concatTemplateString = function concatTemplateString2(literals) {
  for (var _len = arguments.length, placeholders = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
    placeholders[_key - 1] = arguments[_key];
  }
  return literals.raw.reduce((acc, literal, i) => acc + literal + (placeholders[i] ?? ""), "");
};
var handleTypeGetError = (Type, error) => {
  var message = `${error}`;
  var match = message.match(RegExp(`Bad ${Type.name.toLowerCase()} value: .*`));
  if (match) {
    (0, import_kolmafia9.print)(`${match[0]}; if you're certain that this ${Type.name} exists and is spelled correctly, please update KoLMafia`, "red");
  } else {
    (0, import_kolmafia9.print)(message);
  }
};
var createSingleConstant = (Type, converter) => {
  var tagFunction = function tagFunction2(literals) {
    for (var _len2 = arguments.length, placeholders = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
      placeholders[_key2 - 1] = arguments[_key2];
    }
    var input = concatTemplateString.apply(void 0, [literals].concat(placeholders));
    try {
      return Type.get(input);
    } catch (error) {
      handleTypeGetError(Type, error);
    }
    (0, import_kolmafia9.abort)();
  };
  tagFunction.cls = Type;
  tagFunction.none = Type.none;
  tagFunction.get = (name) => {
    var value = converter(name);
    return value === Type.none ? null : value;
  };
  return tagFunction;
};
var createPluralConstant = (Type) => {
  var tagFunction = function tagFunction2(literals) {
    for (var _len3 = arguments.length, placeholders = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
      placeholders[_key3 - 1] = arguments[_key3];
    }
    var input = concatTemplateString.apply(void 0, [literals].concat(placeholders));
    if (input === "") {
      return Type.all();
    }
    try {
      return Type.get(splitByCommasWithEscapes(input));
    } catch (error) {
      handleTypeGetError(Type, error);
    }
    (0, import_kolmafia9.abort)();
  };
  tagFunction.all = () => Type.all();
  return tagFunction;
};
var $bounty = createSingleConstant(import_kolmafia9.Bounty, import_kolmafia9.toBounty);
var $bounties = createPluralConstant(import_kolmafia9.Bounty);
var $class = createSingleConstant(import_kolmafia9.Class, import_kolmafia9.toClass);
var $classes = createPluralConstant(import_kolmafia9.Class);
var $coinmaster = createSingleConstant(import_kolmafia9.Coinmaster, import_kolmafia9.toCoinmaster);
var $coinmasters = createPluralConstant(import_kolmafia9.Coinmaster);
var $effect = createSingleConstant(import_kolmafia9.Effect, import_kolmafia9.toEffect);
var $effects = createPluralConstant(import_kolmafia9.Effect);
var $element = createSingleConstant(import_kolmafia9.Element, import_kolmafia9.toElement);
var $elements = createPluralConstant(import_kolmafia9.Element);
var $familiar = createSingleConstant(import_kolmafia9.Familiar, import_kolmafia9.toFamiliar);
var $familiars = createPluralConstant(import_kolmafia9.Familiar);
var $item = createSingleConstant(import_kolmafia9.Item, import_kolmafia9.toItem);
var $items = createPluralConstant(import_kolmafia9.Item);
var $location = createSingleConstant(import_kolmafia9.Location, import_kolmafia9.toLocation);
var $locations = createPluralConstant(import_kolmafia9.Location);
var $modifier = createSingleConstant(import_kolmafia9.Modifier, import_kolmafia9.toModifier);
var $modifiers = createPluralConstant(import_kolmafia9.Modifier);
var $monster = createSingleConstant(import_kolmafia9.Monster, import_kolmafia9.toMonster);
var $monsters = createPluralConstant(import_kolmafia9.Monster);
var $path = createSingleConstant(import_kolmafia9.Path, import_kolmafia9.toPath);
var $paths = createPluralConstant(import_kolmafia9.Path);
var $phylum = createSingleConstant(import_kolmafia9.Phylum, import_kolmafia9.toPhylum);
var $phyla = createPluralConstant(import_kolmafia9.Phylum);
var $servant = createSingleConstant(import_kolmafia9.Servant, import_kolmafia9.toServant);
var $servants = createPluralConstant(import_kolmafia9.Servant);
var $skill = createSingleConstant(import_kolmafia9.Skill, import_kolmafia9.toSkill);
var $skills = createPluralConstant(import_kolmafia9.Skill);
var $slot = createSingleConstant(import_kolmafia9.Slot, import_kolmafia9.toSlot);
var $slots = createPluralConstant(import_kolmafia9.Slot);
var $stat = createSingleConstant(import_kolmafia9.Stat, import_kolmafia9.toStat);
var $stats = createPluralConstant(import_kolmafia9.Stat);
var $thrall = createSingleConstant(import_kolmafia9.Thrall, import_kolmafia9.toThrall);
var $thralls = createPluralConstant(import_kolmafia9.Thrall);

// node_modules/libram/dist/lib.js
function _createForOfIteratorHelper6(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray6(r)) || t && r && "number" == typeof r.length) {
      e && (r = e);
      var _n = 0, F = function F2() {
      };
      return { s: F, n: function n() {
        return _n >= r.length ? { done: true } : { done: false, value: r[_n++] };
      }, e: function e2(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, i = false;
  return { s: function s() {
    e = e.call(r);
  }, n: function n() {
    var r2 = e.next();
    return a = r2.done, r2;
  }, e: function e2(r2) {
    i = true, o = r2;
  }, f: function f() {
    try {
      if (!a) {
        var r2 = e.return;
        if (null != r2 && (r2 = r2.call(e), Object(r2) !== r2)) throw TypeError("iterator result is not an object");
      }
    } finally {
      if (i) throw o;
    }
  } };
}
function _slicedToArray2(r, e) {
  return _iterableToArrayLimit2(r, e) || _unsupportedIterableToArray6(r, e) || _nonIterableRest2();
}
function _nonIterableRest2() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray6(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray6(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray6(r, a) : void 0;
  }
}
function _arrayLikeToArray6(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _iterableToArrayLimit2(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r;
  if (null != t) {
    var e, n, i, a, o = [], u = true, f = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        u = false;
      } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = true) ;
    } catch (r2) {
      f = true, n = r2;
    } finally {
      try {
        if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return;
      } finally {
        if (f) throw n;
      }
    }
    return o;
  }
}
function have(thing) {
  var quantity = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
  if (thing instanceof import_kolmafia10.Effect) {
    return (0, import_kolmafia10.haveEffect)(thing) >= quantity;
  }
  if (thing instanceof import_kolmafia10.Familiar) {
    return (0, import_kolmafia10.haveFamiliar)(thing);
  }
  if (thing instanceof import_kolmafia10.Item) {
    return (0, import_kolmafia10.availableAmount)(thing) >= quantity;
  }
  if (thing instanceof import_kolmafia10.Servant) {
    return (0, import_kolmafia10.haveServant)(thing);
  }
  if (thing instanceof import_kolmafia10.Skill) {
    return (0, import_kolmafia10.haveSkill)(thing);
  }
  if (thing instanceof import_kolmafia10.Thrall) {
    var thrall = (0, import_kolmafia10.myThrall)();
    return thrall.id === thing.id && thrall.level >= quantity;
  }
  return false;
}
var Wanderer;
(function(Wanderer2) {
  Wanderer2["Digitize"] = "Digitize Monster";
  Wanderer2["Enamorang"] = "Enamorang Monster";
  Wanderer2["Familiar"] = "Familiar";
  Wanderer2["Holiday"] = "Holiday Monster";
  Wanderer2["Kramco"] = "Kramco";
  Wanderer2["Nemesis"] = "Nemesis Assassin";
  Wanderer2["Portscan"] = "portscan.edu";
  Wanderer2["Romantic"] = "Romantic Monster";
  Wanderer2["Vote"] = "Vote Monster";
})(Wanderer || (Wanderer = {}));
var GARDEN_ITEMS = {
  pumpkin: $item`packet of pumpkin seeds`,
  peppermint: $item`Peppermint Pip Packet`,
  skeleton: $item`packet of dragon's teeth`,
  beer: $item`packet of beer seeds`,
  winter: $item`packet of winter seeds`,
  thanksgarden: $item`packet of thanksgarden seeds`,
  grass: $item`packet of tall grass seeds`,
  mushroom: $item`packet of mushroom spores`,
  rock: $item`packet of rock seeds`,
  black_rose: $item`black garden rose`
};
var deterministicWanderers = [Wanderer.Digitize, Wanderer.Portscan];
var QuestState;
(function(QuestState2) {
  QuestState2[QuestState2["UNSTARTED"] = -1] = "UNSTARTED";
  QuestState2[QuestState2["STARTED"] = 0] = "STARTED";
  QuestState2[QuestState2["FINISHED"] = 999] = "FINISHED";
  QuestState2[QuestState2["BLANK"] = Infinity] = "BLANK";
})(QuestState || (QuestState = {}));
var holidayWanderers = /* @__PURE__ */ new Map(
  [
    [
      "El Dia De Los Muertos Borrachos",
      $monsters`Novia Cadáver, Novio Cadáver, Padre Cadáver, Persona Inocente Cadáver`
    ],
    [
      "Feast of Boris",
      $monsters`Candied Yam Golem, Malevolent Tofurkey, Possessed Can of Cranberry Sauce, Stuffing Golem`
    ],
    [
      "Talk Like a Pirate Day",
      $monsters`ambulatory pirate, migratory pirate, peripatetic pirate`
    ]
  ]
);
var telescopeStats = /* @__PURE__ */ new Map(
  [
    [
      "standing around flexing their muscles and using grip exercisers",
      $stat`Muscle`
    ],
    [
      "sitting around playing chess and solving complicated-looking logic puzzles",
      $stat`Mysticality`
    ],
    ["all wearing sunglasses and dancing", $stat`Moxie`]
  ]
);
var telescopeElements = /* @__PURE__ */ new Map(
  [
    ["people, all of whom appear to be on fire", $element`hot`],
    ["people, surrounded by a cloud of eldritch mist", $element`spooky`],
    ["greasy-looking people furtively skulking around", $element`sleaze`],
    ["people, surrounded by garbage and clouds of flies", $element`stench`],
    ["people, clustered around a group of igloos", $element`cold`]
  ]
);
var hedgeTrap1 = /* @__PURE__ */ new Map(
  [
    ["smoldering bushes on the outskirts of a hedge maze", $element`hot`],
    [
      "creepy-looking black bushes on the outskirts of a hedge maze",
      $element`spooky`
    ],
    ["purplish, greasy-looking hedges", $element`sleaze`],
    [
      "nasty-looking, dripping green bushes on the outskirts of a hedge maze",
      $element`stench`
    ],
    ["frost-rimed bushes on the outskirts of a hedge maze", $element`cold`]
  ]
);
var hedgeTrap2 = /* @__PURE__ */ new Map(
  [
    ["smoke rising from deeper within the maze", $element`hot`],
    [
      "a miasma of eldritch vapors rising from deeper within the maze",
      $element`spooky`
    ],
    [
      "a greasy purple cloud hanging over the center of the maze",
      $element`sleaze`
    ],
    ["a cloud of green gas hovering over the maze", $element`stench`],
    ["wintry mists rising from deeper within the maze", $element`cold`]
  ]
);
var hedgeTrap3 = /* @__PURE__ */ new Map(
  [
    ["with lava slowly oozing out of it", $element`hot`],
    ["surrounded by creepy black mist", $element`spooky`],
    ["that occasionally vomits out a greasy ball of hair", $element`sleaze`],
    ["disgorging a really surprising amount of sewage", $element`stench`],
    ["occasionally disgorging a bunch of ice cubes", $element`cold`]
  ]
);
var byStat = makeByXFunction(() => (0, import_kolmafia10.myPrimestat)().toString());
var byClass = makeByXFunction(() => (0, import_kolmafia10.myClass)().toString());
function makeScalerCalcFunction(cache, pattern) {
  return function(monster) {
    var _pattern$exec;
    var current = cache.get(monster);
    if (current !== void 0)
      return (0, import_kolmafia10.monsterEval)(current);
    var result = (((_pattern$exec = pattern.exec(monster.attributes)) === null || _pattern$exec === void 0 ? void 0 : _pattern$exec.slice(1)) ?? []).find((m) => m !== void 0) ?? "0";
    cache.set(monster, result);
    return (0, import_kolmafia10.monsterEval)(result);
  };
}
var scalerRates = /* @__PURE__ */ new Map();
var scalerCaps = /* @__PURE__ */ new Map();
var SCALE_RATE_PATTERN = /Scale: (?:\[([^\]]*)\]|(\d*))/;
var SCALE_CAP_PATTERN = /Cap: (?:\[([^\]]*)\]|(\d*))/;
var getScalingRate = makeScalerCalcFunction(scalerRates, SCALE_RATE_PATTERN);
var getScalingCap = makeScalerCalcFunction(scalerCaps, SCALE_CAP_PATTERN);
var makeBulkFunction = (action) => (items) => {
  (0, import_kolmafia10.batchOpen)();
  var _iterator2 = _createForOfIteratorHelper6(
    items.entries()
  ), _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
      var _step2$value = _slicedToArray2(_step2.value, 2), item = _step2$value[0], quantity = _step2$value[1];
      action(quantity, item);
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return (0, import_kolmafia10.batchClose)();
};
var bulkAutosell = makeBulkFunction(import_kolmafia10.autosell);
var bulkPutCloset = makeBulkFunction(import_kolmafia10.putCloset);
var bulkPutDisplay = makeBulkFunction(import_kolmafia10.putDisplay);
var bulkPutStash = makeBulkFunction(import_kolmafia10.putStash);
var bulkTakeCloset = makeBulkFunction(import_kolmafia10.takeCloset);
var bulkTakeDisplay = makeBulkFunction(import_kolmafia10.takeDisplay);
var bulkTakeShop = makeBulkFunction(import_kolmafia10.takeShop);
var bulkTakeStash = makeBulkFunction(import_kolmafia10.takeStash);
var bulkTakeStorage = makeBulkFunction(import_kolmafia10.takeStorage);
var regularFamiliarTags = Object.freeze(
  [
    "animal",
    "insect",
    "haseyes",
    "haswings",
    "fast",
    "bite",
    "flies",
    "hashands",
    "wearsclothes",
    "organic",
    "vegetable",
    "hovers",
    "edible",
    "food",
    "sentient",
    "cute",
    "mineral",
    "polygonal",
    "object",
    "undead",
    "cantalk",
    "evil",
    "orb",
    "spooky",
    "sleaze",
    "aquatic",
    "swims",
    "isclothes",
    "phallic",
    "stench",
    "hot",
    "hasbeak",
    "haslegs",
    "robot",
    "technological",
    "hard",
    "cold",
    "hasbones",
    "hasclaws",
    "reallyevil",
    "good",
    "person",
    "humanoid",
    "animatedart",
    "software",
    "hasshell",
    "hasstinger"
  ]
);
var regularFamiliarTagSet = new Set(regularFamiliarTags);
var pokefamUltTags = Object.freeze(
  [
    "ult_bearhug",
    "ult_sticktreats",
    "ult_owlstare",
    "ult_bloodbath",
    "ult_pepperscorn",
    "ult_rainbowstorm"
  ]
);
var SPECIAL_ULTS = /* @__PURE__ */ new Map(
  [
    [$familiar`Nursine`, ["ult_bearhug"]],
    [$familiar`Caramel`, ["ult_sticktreats"]],
    [$familiar`Smashmoth`, ["ult_owlstare"]],
    [$familiar`Slotter`, ["ult_bloodbath"]],
    [$familiar`Cornbeefadon`, ["ult_pepperscorn"]],
    [$familiar`Mu`, ["ult_rainbowstorm"]]
  ]
);

// node_modules/libram/dist/maximize.js
var import_kolmafia11 = require("kolmafia");
function _slicedToArray3(r, e) {
  return _iterableToArrayLimit3(r, e) || _unsupportedIterableToArray7(r, e) || _nonIterableRest3();
}
function _nonIterableRest3() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArrayLimit3(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r;
  if (null != t) {
    var e, n, i, a, o = [], u = true, f = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        u = false;
      } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = true) ;
    } catch (r2) {
      f = true, n = r2;
    } finally {
      try {
        if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return;
      } finally {
        if (f) throw n;
      }
    }
    return o;
  }
}
function _classPrivateFieldInitSpec(e, t, a) {
  _checkPrivateRedeclaration(e, t), t.set(e, a);
}
function _checkPrivateRedeclaration(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function _classPrivateFieldGet(s, a) {
  return s.get(_assertClassBrand(s, a));
}
function _classPrivateFieldSet(s, a, r) {
  return s.set(_assertClassBrand(s, a), r), r;
}
function _assertClassBrand(e, t, n) {
  if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function _defineProperties5(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey7(o.key), o);
  }
}
function _createClass5(e, r, t) {
  return r && _defineProperties5(e.prototype, r), t && _defineProperties5(e, t), Object.defineProperty(e, "prototype", { writable: false }), e;
}
function _classCallCheck5(a, o) {
  if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function");
}
function _createForOfIteratorHelper7(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray7(r)) || t && r && "number" == typeof r.length) {
      e && (r = e);
      var _n = 0, F = function F2() {
      };
      return { s: F, n: function n() {
        return _n >= r.length ? { done: true } : { done: false, value: r[_n++] };
      }, e: function e2(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, i = false;
  return { s: function s() {
    e = e.call(r);
  }, n: function n() {
    var r2 = e.next();
    return a = r2.done, r2;
  }, e: function e2(r2) {
    i = true, o = r2;
  }, f: function f() {
    try {
      if (!a) {
        var r2 = e.return;
        if (null != r2 && (r2 = r2.call(e), Object(r2) !== r2)) throw TypeError("iterator result is not an object");
      }
    } finally {
      if (i) throw o;
    }
  } };
}
function ownKeys4(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread4(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys4(Object(t), true).forEach(function(r2) {
      _defineProperty6(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys4(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _defineProperty6(e, r, t) {
  return (r = _toPropertyKey7(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey7(t) {
  var i = _toPrimitive7(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive7(t, e) {
  if ("object" != typeof t && "function" != typeof t || !t) return t;
  for (var i, o, r = _toPrimitive7.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--; ) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function _toConsumableArray5(r) {
  var a = _iterableToArray5(r);
  return a === r ? _arrayLikeToArray7(r) : a || _unsupportedIterableToArray7(r) || _nonIterableSpread5();
}
function _nonIterableSpread5() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray7(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray7(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray7(r, a) : void 0;
  }
}
function _iterableToArray5(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done; ) o.push(t.value);
    return o;
  }
}
function _arrayLikeToArray7(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function toMaximizerName(_ref) {
  var name = _ref.name, id = _ref.id;
  return name.includes(";") ? `\xB6${id}` : name;
}
function mergeMaximizeOptions(defaultOptions, addendums) {
  return {
    updateOnFamiliarChange: addendums.updateOnFamiliarChange ?? defaultOptions.updateOnFamiliarChange,
    updateOnCanEquipChanged: addendums.updateOnCanEquipChanged ?? defaultOptions.updateOnCanEquipChanged,
    updateOnLocationChange: addendums.updateOnLocationChange ?? defaultOptions.updateOnLocationChange,
    useOutfitCaching: addendums.useOutfitCaching ?? defaultOptions.useOutfitCaching,
    forceEquip: [].concat(_toConsumableArray5(defaultOptions.forceEquip), _toConsumableArray5(addendums.forceEquip ?? [])),
    preventEquip: [].concat(_toConsumableArray5(
      defaultOptions.preventEquip
    ), _toConsumableArray5(
      addendums.preventEquip ?? []
    )).filter((item) => {
      var _addendums$forceEquip;
      return !defaultOptions.forceEquip.includes(item) && !((_addendums$forceEquip = addendums.forceEquip) !== null && _addendums$forceEquip !== void 0 && _addendums$forceEquip.includes(item));
    }),
    bonusEquip: new Map(
      [].concat(_toConsumableArray5(
        defaultOptions.bonusEquip
      ), _toConsumableArray5(
        addendums.bonusEquip ?? []
      ))
    ),
    onlySlot: addendums.onlySlot ?? defaultOptions.onlySlot,
    preventSlot: [].concat(_toConsumableArray5(
      defaultOptions.preventSlot
    ), _toConsumableArray5(
      addendums.preventSlot ?? []
    )),
    forceUpdate: addendums.forceUpdate ?? defaultOptions.forceUpdate,
    modes: _objectSpread4(_objectSpread4({}, defaultOptions.modes), addendums.modes ?? {})
  };
}
var defaultMaximizeOptions = {
  updateOnFamiliarChange: true,
  updateOnCanEquipChanged: true,
  updateOnLocationChange: false,
  useOutfitCaching: true,
  forceEquip: [],
  preventEquip: [],
  bonusEquip: /* @__PURE__ */ new Map(),
  onlySlot: [],
  preventSlot: [],
  forceUpdate: false,
  modes: {}
};
var modeableCommands = [
  "backupcamera",
  "umbrella",
  "snowsuit",
  "edpiece",
  "retrocape",
  "parka",
  "jillcandle"
];
var modeableItems = {
  backupcamera: $item`backup camera`,
  umbrella: $item`unbreakable umbrella`,
  snowsuit: $item`Snow Suit`,
  edpiece: $item`The Crown of Ed the Undying`,
  retrocape: $item`unwrapped knock-off retro superhero cape`,
  parka: $item`Jurassic Parka`,
  jillcandle: $item`LED candle`
};
var modeableState = {
  backupcamera: () => (0, import_kolmafia11.getProperty)("backupCameraMode"),
  umbrella: () => (0, import_kolmafia11.getProperty)("umbrellaState"),
  snowsuit: () => (0, import_kolmafia11.getProperty)("snowsuit"),
  edpiece: () => (0, import_kolmafia11.getProperty)("edPiece"),
  retrocape: () => (0, import_kolmafia11.getProperty)("retroCapeSuperhero") + " " + (0, import_kolmafia11.getProperty)("retroCapeWashingInstructions"),
  parka: () => (0, import_kolmafia11.getProperty)("parkaMode"),
  jillcandle: () => (0, import_kolmafia11.getProperty)("ledCandleMode")
};
function getCurrentModes() {
  var modes = {};
  var _iterator = _createForOfIteratorHelper7(
    modeableCommands
  ), _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      var key2 = _step.value;
      if ((0, import_kolmafia11.haveEquipped)(modeableItems[key2])) {
        modes[key2] = modeableState[key2]();
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return modes;
}
function applyModes(modes) {
  var _iterator2 = _createForOfIteratorHelper7(
    modeableCommands
  ), _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
      var command = _step2.value;
      if ((0, import_kolmafia11.haveEquipped)(modeableItems[command]) && modes[command] !== void 0) {
        if (modeableState[command]() !== modes[command]) {
          (0, import_kolmafia11.cliExecute)(command + " " + modes[command]);
        }
      }
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
}
var cachedSlots = $slots`hat, weapon, off-hand, back, shirt, pants, acc1, acc2, acc3, familiar`;
var CacheEntry = /* @__PURE__ */ _createClass5(
  function CacheEntry2(equipment, rider, familiar, canEquipItemCount2, modes) {
    _classCallCheck5(this, CacheEntry2);
    _defineProperty6(this, "equipment", void 0);
    _defineProperty6(this, "rider", void 0);
    _defineProperty6(this, "familiar", void 0);
    _defineProperty6(this, "canEquipItemCount", void 0);
    _defineProperty6(this, "modes", void 0);
    this.equipment = equipment;
    this.rider = rider;
    this.familiar = familiar;
    this.canEquipItemCount = canEquipItemCount2;
    this.modes = modes;
  }
);
var _outfitSlots = /* @__PURE__ */ new WeakMap();
var _useHistory = /* @__PURE__ */ new WeakMap();
var _maxSize = /* @__PURE__ */ new WeakMap();
var OutfitLRUCache = /* @__PURE__ */ (function() {
  function OutfitLRUCache2(maxSize) {
    _classCallCheck5(this, OutfitLRUCache2);
    _classPrivateFieldInitSpec(this, _outfitSlots, []);
    _classPrivateFieldInitSpec(this, _useHistory, []);
    _classPrivateFieldInitSpec(this, _maxSize, void 0);
    _classPrivateFieldSet(_maxSize, this, maxSize);
  }
  return _createClass5(OutfitLRUCache2, [{ key: "checkConsistent", value: function checkConsistent() {
    if (_classPrivateFieldGet(_useHistory, this).length !== _classPrivateFieldGet(_outfitSlots, this).length || !_toConsumableArray5(_classPrivateFieldGet(_useHistory, this)).sort().every((value, index) => value === index)) {
      throw new Error("Outfit cache consistency failed.");
    }
  } }, { key: "promote", value: function promote(index) {
    _classPrivateFieldSet(_useHistory, this, [index].concat(_toConsumableArray5(_classPrivateFieldGet(_useHistory, this).filter((i) => i !== index))));
    this.checkConsistent();
  } }, { key: "get", value: function get(key2) {
    var index = _classPrivateFieldGet(_outfitSlots, this).indexOf(key2);
    if (index < 0)
      return void 0;
    this.promote(index);
    return `${OutfitLRUCache2.OUTFIT_PREFIX} ${index}`;
  } }, { key: "insert", value: function insert(key2) {
    var lastUseIndex = void 0;
    if (_classPrivateFieldGet(_outfitSlots, this).length >= _classPrivateFieldGet(_maxSize, this)) {
      lastUseIndex = _classPrivateFieldGet(_useHistory, this).pop();
      if (lastUseIndex === void 0) {
        throw new Error("Outfit cache consistency failed.");
      }
      _classPrivateFieldGet(_useHistory, this).splice(0, 0, lastUseIndex);
      _classPrivateFieldGet(_outfitSlots, this)[lastUseIndex] = key2;
      this.checkConsistent();
      return `${OutfitLRUCache2.OUTFIT_PREFIX} ${lastUseIndex}`;
    } else {
      var index = _classPrivateFieldGet(_outfitSlots, this).push(key2) - 1;
      _classPrivateFieldGet(_useHistory, this).splice(0, 0, index);
      this.checkConsistent();
      return `${OutfitLRUCache2.OUTFIT_PREFIX} ${index}`;
    }
  } }, { key: "clear", value: function clear() {
    _classPrivateFieldSet(_outfitSlots, this, []);
    _classPrivateFieldSet(_useHistory, this, []);
  } }]);
})();
_defineProperty6(OutfitLRUCache, "OUTFIT_PREFIX", "Script Outfit");
function saveOutfit(name) {
  (0, import_kolmafia11.cliExecute)(`outfit save ${name}`);
}
var cachedObjectives = {};
var outfitCache = new OutfitLRUCache(6);
var cachedStats = [0, 0, 0];
var cachedCanEquipItemCount = 0;
function canEquipItemCount() {
  var stats = $stats`Muscle, Mysticality, Moxie`.map((stat) => Math.min((0, import_kolmafia11.myBasestat)(stat), 300));
  if (stats.every((value, index) => value === cachedStats[index])) {
    return cachedCanEquipItemCount;
  }
  cachedStats = stats;
  cachedCanEquipItemCount = import_kolmafia11.Item.all().filter((item) => (0, import_kolmafia11.canEquip)(item)).length;
  return cachedCanEquipItemCount;
}
function checkCache(cacheKey, options) {
  var entry = cachedObjectives[cacheKey];
  if (!entry) {
    return null;
  }
  if (options.updateOnFamiliarChange && (0, import_kolmafia11.myFamiliar)() !== entry.familiar) {
    logger_default.warning("Equipment found in maximize cache but familiar is different.");
    return null;
  }
  if (options.updateOnCanEquipChanged && entry.canEquipItemCount !== canEquipItemCount()) {
    logger_default.warning("Equipment found in maximize cache but equippable item list is out of date.");
    return null;
  }
  return entry;
}
function applyCached(entry, options) {
  var outfitName = options.useOutfitCaching ? outfitCache.get(entry) : void 0;
  if (outfitName) {
    if (!(0, import_kolmafia11.isWearingOutfit)(outfitName)) {
      (0, import_kolmafia11.outfit)(outfitName);
    }
    var familiarEquip = entry.equipment.get($slot`familiar`);
    if (familiarEquip)
      (0, import_kolmafia11.equip)($slot`familiar`, familiarEquip);
  } else {
    var _iterator3 = _createForOfIteratorHelper7(
      entry.equipment
    ), _step3;
    try {
      for (_iterator3.s(); !(_step3 = _iterator3.n()).done; ) {
        var _step3$value = _slicedToArray3(_step3.value, 2), slot = _step3$value[0], item = _step3$value[1];
        if ((0, import_kolmafia11.equippedItem)(slot) !== item && (0, import_kolmafia11.availableAmount)(item) > 0) {
          (0, import_kolmafia11.equip)(slot, item);
        }
      }
    } catch (err) {
      _iterator3.e(err);
    } finally {
      _iterator3.f();
    }
    if (verifyCached(entry) && options.useOutfitCaching) {
      var _outfitName = outfitCache.insert(entry);
      logger_default.info(`Saving equipment to outfit ${_outfitName}.`);
      saveOutfit(_outfitName);
    }
  }
  if ((0, import_kolmafia11.equippedAmount)($item`Crown of Thrones`) > 0 && entry.rider.get($item`Crown of Thrones`)) {
    (0, import_kolmafia11.enthroneFamiliar)(entry.rider.get($item`Crown of Thrones`) || $familiar.none);
  }
  if ((0, import_kolmafia11.equippedAmount)($item`Buddy Bjorn`) > 0 && entry.rider.get($item`Buddy Bjorn`)) {
    (0, import_kolmafia11.bjornifyFamiliar)(entry.rider.get($item`Buddy Bjorn`) || $familiar.none);
  }
  applyModes(_objectSpread4(_objectSpread4({}, entry.modes), options.modes));
}
var slotStructure = [
  $slots`hat`,
  $slots`back`,
  $slots`shirt`,
  $slots`weapon, off-hand`,
  $slots`pants`,
  $slots`acc1, acc2, acc3`,
  $slots`familiar`
];
function verifyCached(entry) {
  var warn = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : true;
  var success = true;
  var _iterator4 = _createForOfIteratorHelper7(
    slotStructure
  ), _step4;
  try {
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done; ) {
      var slotGroup = _step4.value;
      var desiredSlots = slotGroup.map((slot) => [slot, entry.equipment.get(slot) ?? null]).filter((_ref2) => {
        var _ref3 = _slicedToArray3(_ref2, 2), item = _ref3[1];
        return item !== null;
      });
      var desiredSet = desiredSlots.map((_ref4) => {
        var _ref5 = _slicedToArray3(_ref4, 2), item = _ref5[1];
        return item;
      });
      var equippedSet = desiredSlots.map((_ref6) => {
        var _ref7 = _slicedToArray3(_ref6, 1), slot = _ref7[0];
        return (0, import_kolmafia11.equippedItem)(slot);
      });
      if (!setEqual(desiredSet, equippedSet)) {
        if (warn) {
          logger_default.warning(`Failed to apply cached ${desiredSet.join(", ")} in ${slotGroup.join(", ")}.`);
        }
        success = false;
      }
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  if ((0, import_kolmafia11.equippedAmount)($item`Crown of Thrones`) > 0 && entry.rider.get($item`Crown of Thrones`)) {
    if (entry.rider.get($item`Crown of Thrones`) !== (0, import_kolmafia11.myEnthronedFamiliar)()) {
      if (warn) {
        logger_default.warning(`Failed to apply ${entry.rider.get($item`Crown of Thrones`)} in ${$item`Crown of Thrones`}.`);
      }
      success = false;
    }
  }
  if ((0, import_kolmafia11.equippedAmount)($item`Buddy Bjorn`) > 0 && entry.rider.get($item`Buddy Bjorn`)) {
    if (entry.rider.get($item`Buddy Bjorn`) !== (0, import_kolmafia11.myBjornedFamiliar)()) {
      if (warn) {
        logger_default.warning(`Failed to apply${entry.rider.get($item`Buddy Bjorn`)} in ${$item`Buddy Bjorn`}.`);
      }
      success = false;
    }
  }
  return success;
}
function saveCached(cacheKey, options) {
  var equipment = /* @__PURE__ */ new Map();
  var rider = /* @__PURE__ */ new Map();
  var _iterator5 = _createForOfIteratorHelper7(
    cachedSlots
  ), _step5;
  try {
    for (_iterator5.s(); !(_step5 = _iterator5.n()).done; ) {
      var _slot2 = _step5.value;
      equipment.set(_slot2, (0, import_kolmafia11.equippedItem)(_slot2));
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  if ((0, import_kolmafia11.equippedAmount)($item`card sleeve`) > 0) {
    equipment.set($slot`card-sleeve`, (0, import_kolmafia11.equippedItem)($slot`card-sleeve`));
  }
  if ((0, import_kolmafia11.equippedAmount)($item`Crown of Thrones`) > 0) {
    rider.set($item`Crown of Thrones`, (0, import_kolmafia11.myEnthronedFamiliar)());
  }
  if ((0, import_kolmafia11.equippedAmount)($item`Buddy Bjorn`) > 0) {
    rider.set($item`Buddy Bjorn`, (0, import_kolmafia11.myBjornedFamiliar)());
  }
  if (options.preventSlot && options.preventSlot.length > 0) {
    var _iterator6 = _createForOfIteratorHelper7(
      options.preventSlot
    ), _step6;
    try {
      for (_iterator6.s(); !(_step6 = _iterator6.n()).done; ) {
        var slot = _step6.value;
        equipment.delete(slot);
      }
    } catch (err) {
      _iterator6.e(err);
    } finally {
      _iterator6.f();
    }
    if (options.preventSlot.includes($slot`buddy-bjorn`)) {
      rider.delete($item`Buddy Bjorn`);
    }
    if (options.preventSlot.includes($slot`crown-of-thrones`)) {
      rider.delete($item`Crown of Thrones`);
    }
  }
  if (options.onlySlot && options.onlySlot.length > 0) {
    var _iterator7 = _createForOfIteratorHelper7(
      import_kolmafia11.Slot.all()
    ), _step7;
    try {
      for (_iterator7.s(); !(_step7 = _iterator7.n()).done; ) {
        var _slot = _step7.value;
        if (!options.onlySlot.includes(_slot)) {
          equipment.delete(_slot);
        }
      }
    } catch (err) {
      _iterator7.e(err);
    } finally {
      _iterator7.f();
    }
    if (!options.onlySlot.includes($slot`buddy-bjorn`)) {
      rider.delete($item`Buddy Bjorn`);
    }
    if (!options.onlySlot.includes($slot`crown-of-thrones`)) {
      rider.delete($item`Crown of Thrones`);
    }
  }
  var entry = new CacheEntry(equipment, rider, (0, import_kolmafia11.myFamiliar)(), canEquipItemCount(), _objectSpread4(_objectSpread4({}, getCurrentModes()), options.modes));
  cachedObjectives[cacheKey] = entry;
  if (options.useOutfitCaching) {
    var outfitName = outfitCache.insert(entry);
    logger_default.info(`Saving equipment to outfit ${outfitName}.`);
    saveOutfit(outfitName);
  }
}
function maximizeCached(objectives) {
  var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  var fullOptions = mergeMaximizeOptions(defaultMaximizeOptions, options);
  var forceEquip = fullOptions.forceEquip, preventEquip = fullOptions.preventEquip, bonusEquip = fullOptions.bonusEquip, onlySlot = fullOptions.onlySlot, preventSlot = fullOptions.preventSlot, forceUpdate = fullOptions.forceUpdate;
  var objective = _toConsumableArray5(
    new Set(
      [].concat(_toConsumableArray5(
        objectives.sort()
      ), _toConsumableArray5(
        forceEquip.map((item) => `"equip ${toMaximizerName(item)}"`).sort()
      ), _toConsumableArray5(
        preventEquip.map((item) => `-"equip ${toMaximizerName(item)}"`).sort()
      ), _toConsumableArray5(
        onlySlot.map((slot) => `${slot}`).sort()
      ), _toConsumableArray5(
        preventSlot.map((slot) => `-${slot}`).sort()
      ), _toConsumableArray5(
        Array.from(bonusEquip.entries()).filter((_ref8) => {
          var _ref9 = _slicedToArray3(_ref8, 2), bonus = _ref9[1];
          return bonus !== 0;
        }).map((_ref0) => {
          var _ref1 = _slicedToArray3(_ref0, 2), item = _ref1[0], bonus = _ref1[1];
          return `${Math.round(bonus * 100) / 100} "bonus ${toMaximizerName(item)}"`;
        }).sort()
      ))
    )
  ).join(", ");
  var untouchedSlots = cachedSlots.filter((slot) => preventSlot.includes(slot) || onlySlot.length > 0 && !onlySlot.includes(slot));
  var cacheKey = [
    objective
  ].concat(_toConsumableArray5(
    untouchedSlots.map((slot) => `${slot}:${(0, import_kolmafia11.equippedItem)(slot)}`).sort()
  ), [
    have($effect`Offhand Remarkable`),
    options.updateOnLocationChange && (0, import_kolmafia11.myLocation)()
  ]).join("; ");
  var cacheEntry = checkCache(cacheKey, fullOptions);
  if (cacheEntry && !forceUpdate) {
    if (verifyCached(cacheEntry, false))
      return true;
    logger_default.info("Equipment found in maximize cache, equipping...");
    applyCached(cacheEntry, fullOptions);
    if (verifyCached(cacheEntry)) {
      logger_default.info(`Equipped cached ${cacheKey}`);
      return true;
    }
    logger_default.warning("Maximize cache application failed, maximizing...");
  }
  var result = (0, import_kolmafia11.maximize)(objective, false);
  saveCached(cacheKey, fullOptions);
  return result;
}

// src/actions/resistance.ts
function _createForOfIteratorHelper8(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray8(r)) || t && r && "number" == typeof r.length) {
      e && (r = e);
      var _n = 0, F = function F2() {
      };
      return { s: F, n: function n() {
        return _n >= r.length ? { done: true } : { done: false, value: r[_n++] };
      }, e: function e2(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, i = false;
  return { s: function s() {
    e = e.call(r);
  }, n: function n() {
    var r2 = e.next();
    return a = r2.done, r2;
  }, e: function e2(r2) {
    i = true, o = r2;
  }, f: function f() {
    try {
      if (!a) {
        var r2 = e.return;
        if (null != r2 && (r2 = r2.call(e), Object(r2) !== r2)) throw TypeError("iterator result is not an object");
      }
    } finally {
      if (i) throw o;
    }
  } };
}
function _unsupportedIterableToArray8(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray8(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray8(r, a) : void 0;
  }
}
function _arrayLikeToArray8(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _classCallCheck6(a, o) {
  if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties6(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey8(o.key), o);
  }
}
function _createClass6(e, r, t) {
  return r && _defineProperties6(e.prototype, r), t && _defineProperties6(e, t), Object.defineProperty(e, "prototype", { writable: false }), e;
}
function _defineProperty7(e, r, t) {
  return (r = _toPropertyKey8(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey8(t) {
  var i = _toPrimitive8(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive8(t, e) {
  if ("object" != typeof t && "function" != typeof t || !t) return t;
  for (var i, o, r = _toPrimitive8.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--; ) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
var MAXIMIZE_SWITCHES = "+switch left-hand man, +switch Exotic Parrot, +switch Cooler Yeti, +switch Mu, +switch Gross Prophet, -tie";
var ALL_RES_MAXIMIZE = `all res, ${MAXIMIZE_SWITCHES}`;
var RESIST_BUFFS = $effects`Elemental Saucesphere, Astral Shell, Scariersauce, Scarysauce`;
function wear(expr, element, target) {
  maximizeCached([expr]);
  if (resistance(element) < target) {
    (0, import_kolmafia12.maximize)(expr, 0, 0, -1, "equip");
  }
}
function resistance(element) {
  return (0, import_kolmafia12.numericModifier)(element.charAt(0).toUpperCase() + element.slice(1) + " Resistance");
}
var ResistancePlanner = /* @__PURE__ */ (function() {
  function ResistancePlanner2() {
    _classCallCheck6(this, ResistancePlanner2);
    _defineProperty7(
      this,
      "allResOutfit",
      /* @__PURE__ */ new Map()
    );
    _defineProperty7(
      this,
      "bestSpecialized",
      /* @__PURE__ */ new Map()
    );
  }
  return _createClass6(ResistancePlanner2, [{ key: "wearAllRes", value: function wearAllRes() {
    maximizeCached([ALL_RES_MAXIMIZE]);
    this.readAllRes();
  } }, { key: "mightReach", value: function mightReach(element, needed) {
    return (this.allResOutfit.get(element) ?? 0) >= needed || (this.bestSpecialized.get(element) ?? Infinity) >= needed;
  } }, { key: "reach", value: function reach(element, needed) {
    if (resistance(element) >= needed) {
      return true;
    }
    var allRes = this.allResOutfit.get(element) ?? 0;
    if (allRes >= needed) {
      wear(ALL_RES_MAXIMIZE, element, allRes);
      this.readAllRes();
    }
    if (resistance(element) < needed && (this.bestSpecialized.get(element) ?? Infinity) >= needed) {
      var reached = specialize(element, needed);
      this.bestSpecialized.set(element, reached + castableResist(element));
    }
    return resistance(element) >= needed;
  } }, { key: "readAllRes", value: function readAllRes() {
    var _iterator = _createForOfIteratorHelper8(
      ELEMENTS.filter((s) => s)
    ), _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done; ) {
        var element = _step.value;
        this.allResOutfit.set(element, resistance(element));
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  } }]);
})();
function castableResist(element) {
  return RESIST_BUFFS.filter(
    (effect) => !have(effect) && have((0, import_kolmafia12.toSkill)(effect))
  ).reduce(
    (total, effect) => total + Math.max(0, (0, import_kolmafia12.numericModifier)(effect, `${element} Resistance`)),
    0
  );
}
function specialize(element, needed) {
  wear(`${element} Resistance, ${MAXIMIZE_SWITCHES}`, element, needed);
  var _iterator2 = _createForOfIteratorHelper8(
    RESIST_BUFFS
  ), _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
      var effect = _step2.value;
      if (resistance(element) >= needed) {
        break;
      }
      if (have(effect) || !have((0, import_kolmafia12.toSkill)(effect)) || (0, import_kolmafia12.numericModifier)(effect, `${element} Resistance`) <= 0 || (0, import_kolmafia12.mpCost)((0, import_kolmafia12.toSkill)(effect)) >= (0, import_kolmafia12.myMp)()) {
        continue;
      }
      if (effect === $effect`Scariersauce`) {
        if (!have($item`velour viscometer`)) continue;
        if ((0, import_kolmafia12.equippedAmount)($item`velour viscometer`) === 0) {
          var oldEquip = (0, import_kolmafia12.equippedItem)($slot`acc1`);
          (0, import_kolmafia12.equip)($slot`acc1`, $item`velour viscometer`);
          (0, import_kolmafia12.useSkill)((0, import_kolmafia12.toSkill)(effect));
          (0, import_kolmafia12.equip)($slot`acc1`, oldEquip);
          continue;
        }
      }
      (0, import_kolmafia12.useSkill)((0, import_kolmafia12.toSkill)(effect));
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return resistance(element);
}

// src/actions/poi.ts
function _createForOfIteratorHelper9(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray9(r)) || t && r && "number" == typeof r.length) {
      e && (r = e);
      var _n = 0, F = function F2() {
      };
      return { s: F, n: function n() {
        return _n >= r.length ? { done: true } : { done: false, value: r[_n++] };
      }, e: function e2(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, i = false;
  return { s: function s() {
    e = e.call(r);
  }, n: function n() {
    var r2 = e.next();
    return a = r2.done, r2;
  }, e: function e2(r2) {
    i = true, o = r2;
  }, f: function f() {
    try {
      if (!a) {
        var r2 = e.return;
        if (null != r2 && (r2 = r2.call(e), Object(r2) !== r2)) throw TypeError("iterator result is not an object");
      }
    } finally {
      if (i) throw o;
    }
  } };
}
function _unsupportedIterableToArray9(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray9(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray9(r, a) : void 0;
  }
}
function _arrayLikeToArray9(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function visitPiles(map, elements2) {
  var candidates = map.sortedRooms().filter(
    (room2) => elements2.has(room2.element) && isPile(map, room2) && !map.isUsed(room2) && !map.isLocked(room2)
  );
  var local = readRequirements();
  var cache = withShared(map, local, candidates);
  var rooms = orderedTargets(map, candidates, cache);
  if (!args.visit || !rooms.length || reachedTurnLimit()) return;
  ensureFree();
  var planner = args.autores ? new ResistancePlanner() : void 0;
  var original = (0, import_kolmafia13.myFamiliar)();
  if (planner && !(0, import_kolmafia13.cliExecute)("checkpoint")) throw new Error("Could not save outfit.");
  try {
    if (planner && rooms.some((room2) => requirement(cache, pileKey(map, room2)) > resistance(room2.element))) {
      planner.wearAllRes();
    }
    var lastBurnCheck = -1;
    var skipped = 0;
    var _iterator = _createForOfIteratorHelper9(
      rooms
    ), _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done; ) {
        var room = _step.value;
        if (reachedTurnLimit()) break;
        if (lastBurnCheck !== (0, import_kolmafia13.myTurncount)()) {
          lastBurnCheck = (0, import_kolmafia13.myTurncount)();
          burnExcessMp();
        }
        if (visitRoom(map, room, local, cache, planner) === false) skipped++;
        ensureFree();
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    if (skipped) (0, import_kolmafia13.print)("Unreachable piles skipped: " + skipped + ". Use list for details.");
  } finally {
    if (planner) {
      try {
        if ((0, import_kolmafia13.myFamiliar)() !== original && !(0, import_kolmafia13.useFamiliar)(original)) (0, import_kolmafia13.print)("Could not restore familiar.", "red");
      } finally {
        if (!(0, import_kolmafia13.cliExecute)("outfit checkpoint")) (0, import_kolmafia13.print)("Could not restore outfit.", "red");
      }
    }
  }
}
function ensureFree() {
  if ((0, import_kolmafia13.handlingChoice)() || (0, import_kolmafia13.currentRound)() > 0) throw new Error("Finish the current choice or fight before visiting.");
}
function visitRoom(map, room, local, cache, planner) {
  var name = map.poiName(room);
  var key2 = pileKey(map, room);
  for (var attempt = 0; attempt < 2; attempt++) {
    var level = requirement(cache, key2);
    if (level >= 0 && !(planner ? planner.reach(room.element, level) : resistance(room.element) >= level)) {
      if (args.list) (0, import_kolmafia13.print)("Skipping " + key2 + ", cannot reach " + level + " resistance.", ELEMENT_COLORS[room.element]);
      return false;
    }
    ensureFree();
    if (reachedTurnLimit()) return;
    var turns = (0, import_kolmafia13.myTurncount)();
    var adv = (0, import_kolmafia13.myAdventures)();
    printStop(map, room, cache, attempt ? "Retrying" : "Visiting");
    try {
      var page = (0, import_kolmafia13.visitUrl)("crimbo26.php?action=poi&pos=" + room.pos, false);
      if ((0, import_kolmafia13.handlingChoice)()) {
        if (!reachedTurnLimit()) (0, import_kolmafia13.runChoice)(1);
        return;
      }
      var needed = parseRequirement(page, name);
      if (needed >= 0) {
        remember(local, key2, needed);
        cache[key2] = needed;
        (0, import_kolmafia13.print)(key2 + " requires " + needed + " resistance.", ELEMENT_COLORS[room.element]);
        if (!planner || needed === level || needed < (args.minres ?? 0) || attempt) return false;
      } else if (attempt) {
        (0, import_kolmafia13.print)("No choice available at " + key2, ELEMENT_COLORS[room.element]);
      }
    } finally {
      (0, import_kolmafia13.visitUrl)("crimbo26.php?action=leave", false);
    }
    if (turns !== (0, import_kolmafia13.myTurncount)() || adv !== (0, import_kolmafia13.myAdventures)()) return;
  }
}

// src/actions/diamonds.ts
var import_kolmafia16 = require("kolmafia");

// src/actions/demons.ts
var import_kolmafia14 = require("kolmafia");
function shouldFeedDemon(page, room) {
  var cap = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : args.demonprice;
  if (cap <= 0) return false;
  var match = page.match(/descitem\((\d+)\)/);
  if (!match) {
    (0, import_kolmafia14.print)(
      `Couldn't figure out what the demon at ${room.pos} wants`,
      "red"
    );
    return false;
  }
  var item = (0, import_kolmafia14.descToItem)(match[1]);
  if (!(item.inebriety > 0)) {
    (0, import_kolmafia14.print)("Unrecognized booze request at " + room.pos + ". Skipping.", "gray");
    return false;
  }
  var price = (0, import_kolmafia14.mallPrice)(item);
  if (!(price > 0 && price <= cap)) {
    if (args.list) (0, import_kolmafia14.print)(
      `Demon wants ${item} (price ${price}, cap ${cap}). Skipping`,
      "gray"
    );
    return false;
  }
  if ((0, import_kolmafia14.itemAmount)(item) === 0) {
    if (args.demonbuy) {
      var result = (0, import_kolmafia14.buy)(item, 1, cap);
      if (result && (0, import_kolmafia14.itemAmount)(item) > 0) {
        (0, import_kolmafia14.print)(`Demon wanted ${item} which you now have...`, "gray");
        return true;
      }
    }
    if (args.list) (0, import_kolmafia14.print)(`Demon wants ${item} but you don't have any, skipping`, "gray");
    return false;
  }
  return true;
}

// src/actions/drinks.ts
var import_kolmafia15 = require("kolmafia");
function _slicedToArray4(r, e) {
  return _iterableToArrayLimit4(r, e) || _unsupportedIterableToArray10(r, e) || _nonIterableRest4();
}
function _nonIterableRest4() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArrayLimit4(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r;
  if (null != t) {
    var e, n, i, a, o = [], u = true, f = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        u = false;
      } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = true) ;
    } catch (r2) {
      f = true, n = r2;
    } finally {
      try {
        if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return;
      } finally {
        if (f) throw n;
      }
    }
    return o;
  }
}
function _toConsumableArray6(r) {
  var a = _iterableToArray6(r);
  return a === r ? _arrayLikeToArray10(r) : a || _unsupportedIterableToArray10(r) || _nonIterableSpread6();
}
function _nonIterableSpread6() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArray6(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done; ) o.push(t.value);
    return o;
  }
}
function _createForOfIteratorHelper10(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray10(r)) || t && r && "number" == typeof r.length) {
      e && (r = e);
      var _n = 0, F = function F2() {
      };
      return { s: F, n: function n() {
        return _n >= r.length ? { done: true } : { done: false, value: r[_n++] };
      }, e: function e2(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, i = false;
  return { s: function s() {
    e = e.call(r);
  }, n: function n() {
    var r2 = e.next();
    return a = r2.done, r2;
  }, e: function e2(r2) {
    i = true, o = r2;
  }, f: function f() {
    try {
      if (!a) {
        var r2 = e.return;
        if (null != r2 && (r2 = r2.call(e), Object(r2) !== r2)) throw TypeError("iterator result is not an object");
      }
    } finally {
      if (i) throw o;
    }
  } };
}
function _unsupportedIterableToArray10(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray10(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray10(r, a) : void 0;
  }
}
function _arrayLikeToArray10(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
var FILE2 = "crimbo26_demon_drinks.json";
var URL = "https://crimbo26.lib.co.nz/sober.json";
function readLocal() {
  var raw = (0, import_kolmafia15.fileToBuffer)(FILE2);
  if (!raw) return {};
  var data = JSON.parse(raw);
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Invalid " + FILE2);
  return data;
}
function booze(id) {
  if (!id || !/^\d+$/.test(id)) return;
  var item = (0, import_kolmafia15.descToItem)(String(id));
  return item && item.inebriety > 0 ? item : void 0;
}
function shared(rooms, local) {
  if (!args.fetch || args.nofetch || !rooms.some((room) => !local[room.pos])) return {};
  var positions = new Set(rooms.map((room) => room.pos));
  var hints = {};
  try {
    var rows = JSON.parse((0, import_kolmafia15.visitUrl)(URL, false)).demons;
    if (!Array.isArray(rows)) throw new Error("Invalid demon list");
    var _iterator = _createForOfIteratorHelper10(
      rows
    ), _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done; ) {
        var row = _step.value;
        if (!row || !Number.isInteger(row.x) || !Number.isInteger(row.y)) continue;
        var pos = row.x + "," + row.y;
        if (positions.has(pos) && !local[pos] && /^\d+$/.test(String(row.descid))) {
          hints[pos] = String(row.descid);
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  } catch (_unused) {
    (0, import_kolmafia15.print)("Shared demon data unavailable. Using local observations.", "gray");
  }
  return hints;
}
function planDrinks(rooms, cap, budget) {
  var local = rooms.length ? readLocal() : {};
  var hints = shared(rooms, local);
  var prices = /* @__PURE__ */ new Map();
  var offers = [];
  var unknown = [];
  var missing = /* @__PURE__ */ new Map();
  var excluded = 0;
  var _iterator2 = _createForOfIteratorHelper10(
    rooms
  ), _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
      var room = _step2.value;
      var _drink = booze(local[room.pos] ?? hints[room.pos]);
      if (!_drink) {
        unknown.push({ room, price: 0 });
        continue;
      }
      if (!prices.has(_drink)) prices.set(_drink, (0, import_kolmafia15.mallPrice)(_drink));
      var price = prices.get(_drink);
      if (!(price > 0 && price <= cap)) {
        excluded++;
        continue;
      }
      if (!args.demonbuy && !(0, import_kolmafia15.itemAmount)(_drink)) {
        missing.set(_drink, (missing.get(_drink) ?? 0) + 1);
        continue;
      }
      offers.push({ room, drink: _drink, price });
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  offers.sort((a, b) => a.price - b.price || Number((0, import_kolmafia15.itemAmount)(b.drink) > 0) - Number((0, import_kolmafia15.itemAmount)(a.drink) > 0));
  var reserved = /* @__PURE__ */ new Map();
  var planned = [];
  var cost = 0;
  var value = 0;
  for (var _i = 0, _offers = offers; _i < _offers.length; _i++) {
    var offer = _offers[_i];
    if (planned.length >= budget) break;
    var drink = offer.drink;
    var used = reserved.get(drink) ?? 0;
    if (used >= (0, import_kolmafia15.itemAmount)(drink)) {
      if (!args.demonbuy) continue;
      cost += offer.price;
    }
    reserved.set(drink, used + 1);
    value += offer.price;
    planned.push(offer);
  }
  if (rooms.length) {
    (0, import_kolmafia15.print)("Known trades within budget: " + planned.length + " (~" + value + " Meat of booze, ~" + cost + " Meat to buy). Unknown requests: " + unknown.length + ". Over cap or unpriced: " + excluded + ".");
    if (missing.size) {
      (0, import_kolmafia15.print)("Missing drinks (up to 10 cheapest within cap): " + _toConsumableArray6(missing).sort((_ref, _ref2) => {
        var _ref3 = _slicedToArray4(_ref, 1), a = _ref3[0];
        var _ref4 = _slicedToArray4(_ref2, 1), b = _ref4[0];
        return prices.get(a) - prices.get(b);
      }).slice(0, 10).map((_ref5) => {
        var _ref6 = _slicedToArray4(_ref5, 2), drink2 = _ref6[0], n = _ref6[1];
        return n + "x " + drink2 + " (" + prices.get(drink2) + " Meat)";
      }).join(", "));
    }
  }
  function observe(room2, page) {
    var _page$match;
    var id = (_page$match = page.match(/descitem\((\d+)\)/)) === null || _page$match === void 0 ? void 0 : _page$match[1];
    if (!id || local[room2.pos] === id || !booze(id)) return;
    local[room2.pos] = id;
    if (!(0, import_kolmafia15.bufferToFile)(JSON.stringify(local), FILE2)) throw new Error("Cannot save " + FILE2);
  }
  return { route: offers.concat(unknown), planned, unknown, observe };
}

// src/actions/diamonds.ts
function _slicedToArray5(r, e) {
  return _iterableToArrayLimit5(r, e) || _unsupportedIterableToArray11(r, e) || _nonIterableRest5();
}
function _nonIterableRest5() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArrayLimit5(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r;
  if (null != t) {
    var e, n, i, a, o = [], u = true, f = false;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        u = false;
      } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = true) ;
    } catch (r2) {
      f = true, n = r2;
    } finally {
      try {
        if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return;
      } finally {
        if (f) throw n;
      }
    }
    return o;
  }
}
function _createForOfIteratorHelper11(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray11(r)) || t && r && "number" == typeof r.length) {
      e && (r = e);
      var _n = 0, F = function F2() {
      };
      return { s: F, n: function n() {
        return _n >= r.length ? { done: true } : { done: false, value: r[_n++] };
      }, e: function e2(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, i = false;
  return { s: function s() {
    e = e.call(r);
  }, n: function n() {
    var r2 = e.next();
    return a = r2.done, r2;
  }, e: function e2(r2) {
    i = true, o = r2;
  }, f: function f() {
    try {
      if (!a) {
        var r2 = e.return;
        if (null != r2 && (r2 = r2.call(e), Object(r2) !== r2)) throw TypeError("iterator result is not an object");
      }
    } finally {
      if (i) throw o;
    }
  } };
}
function _unsupportedIterableToArray11(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray11(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray11(r, a) : void 0;
  }
}
function _arrayLikeToArray11(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function diamondVeins(map) {
  if (args.turns !== void 0 && !Number.isSafeInteger(args.turns)) throw new Error("Use whole-number turns.");
  var neutral = map.sortedRooms().filter(
    (room2) => room2.element === "physical" && !map.isLocked(room2) && !map.isUsed(room2)
  );
  var veins = neutral.filter((room2) => map.isDiamondVein(room2));
  var log = readVeins();
  var plan = chooseGear(!!args.stack, log);
  var rate = plan ? estimate(log, plan) : 4.5;
  var cap = args.demonprice;
  if (plan && veins.length) {
    if (rate >= 5) cap = 0;
    else if (args.diamondvalue !== void 0) {
      cap = Math.min(cap, Math.ceil((5 - rate) * args.diamondvalue) - 1);
    }
  }
  var demons = cap > 0 ? neutral.filter((room2) => Number(room2.poiType) === 5) : [];
  var budget = turnBudget();
  var drinks = planDrinks(demons, cap, budget);
  var trades = drinks.planned.length;
  var fallback = plan ? Math.min(veins.length, budget) : 0;
  var backups = Math.min(fallback, budget - trades);
  var best = trades * 5 + backups * rate;
  (0, import_kolmafia16.print)(veins.length + " available neutral Gem Veins. Shared neutral Sober Demon candidates: " + demons.length + ". Giant veins excluded.", "blue");
  (0, import_kolmafia16.print)(plan ? "Vein gear: " + describe(plan) + " (~" + rate.toFixed(2) + " diamonds/turn)" : "No eligible mining gear. Veins excluded from estimate.");
  if (cap === 0) (0, import_kolmafia16.print)("Skipping Sober Demons for this route.");
  if (demons.length) {
    (0, import_kolmafia16.print)("First try drinks up to " + cap + " Meat (" + (args.demonbuy ? "purchases enabled" : "inventory only") + "). Shared trades may disappear.");
  }
  if (!args.visit) {
    (0, import_kolmafia16.print)("Veins alone: ~" + fallback * rate + " diamonds in " + fallback + " turns.");
    if (trades) (0, import_kolmafia16.print)("With " + trades + " successful trades: ~" + best + " diamonds in " + (trades + backups) + " turns.");
    if (args.list) {
      drinks.planned.forEach((_ref, i) => {
        var room2 = _ref.room, drink2 = _ref.drink, price = _ref.price;
        return printStop(map, room2, {}, "Candidate #" + (i + 1) + " " + drink2 + " (" + price + " Meat)");
      });
      drinks.unknown.slice(0, budget - trades).forEach((_ref2) => {
        var room2 = _ref2.room;
        return printStop(map, room2, {}, "Unknown drink, excluded from estimate");
      });
      veins.slice(0, fallback).forEach((room2, i) => printStop(map, room2, {}, "Fallback #" + (i + 1)));
    }
    (0, import_kolmafia16.print)("Preview only. Add visit to check requests and collect.");
    return;
  }
  if (!budget || !drinks.route.length && !veins.length) return;
  if ((0, import_kolmafia16.handlingChoice)() || (0, import_kolmafia16.currentRound)() > 0) throw new Error("Finish your current encounter first.");
  var diamond = import_kolmafia16.Item.get("Hell diamond");
  var start = (0, import_kolmafia16.myTurncount)();
  var initial = (0, import_kolmafia16.itemAmount)(diamond);
  var lastBurn = -1;
  var completed = 0;
  var checked = 0;
  var skippedVeins = 0;
  try {
    var _iterator = _createForOfIteratorHelper11(
      drinks.route
    ), _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done; ) {
        var _step$value = _step.value, room = _step$value.room, drink = _step$value.drink;
        if (reachedTurnLimit() || (0, import_kolmafia16.myAdventures)() <= 0) break;
        if (drink && !args.demonbuy && !(0, import_kolmafia16.itemAmount)(drink)) continue;
        checked++;
        var before = (0, import_kolmafia16.myTurncount)();
        var adv = (0, import_kolmafia16.myAdventures)();
        if (lastBurn !== before) {
          burnExcessMp();
          lastBurn = before;
        }
        if (args.list) printStop(map, room, {}, "Checking");
        var pos = room.pos;
        var url = "crimbo26.php?action=poi&pos=" + pos;
        try {
          var page = (0, import_kolmafia16.visitUrl)(url, false);
          var offer = (0, import_kolmafia16.handlingChoice)() ? (0, import_kolmafia16.availableChoiceOptions)()[1] : "";
          if (before !== (0, import_kolmafia16.myTurncount)() || adv !== (0, import_kolmafia16.myAdventures)()) throw new Error("Unexpected demon opening cost at " + pos);
          if (offer && !/leave|walk away/i.test(offer)) drinks.observe(room, page);
          if (offer && !/leave|walk away/i.test(offer) && shouldFeedDemon(page, room, cap)) {
            var _current$match, _page$match;
            var current = (0, import_kolmafia16.handlingChoice)() ? page : (0, import_kolmafia16.visitUrl)(url, false);
            var option = (0, import_kolmafia16.handlingChoice)() ? (0, import_kolmafia16.availableChoiceOptions)()[1] : "";
            if (before === (0, import_kolmafia16.myTurncount)() && adv === (0, import_kolmafia16.myAdventures)() && !reachedTurnLimit() && option && !/leave|walk away/i.test(option) && ((_current$match = current.match(/descitem\((\d+)\)/)) === null || _current$match === void 0 ? void 0 : _current$match[1]) === ((_page$match = page.match(/descitem\((\d+)\)/)) === null || _page$match === void 0 ? void 0 : _page$match[1])) {
              if (args.list) printStop(map, room, {}, "Trading");
              (0, import_kolmafia16.runChoice)(1);
            }
          }
        } finally {
          (0, import_kolmafia16.visitUrl)("crimbo26.php?action=leave", false);
        }
        var spent = (0, import_kolmafia16.myTurncount)() - before;
        if ((0, import_kolmafia16.handlingChoice)() || (0, import_kolmafia16.currentRound)() > 0 || spent < 0 || spent > 1) {
          throw new Error("Unexpected Sober Demon result at " + pos + ". Stopping.");
        }
        if (spent === 1) completed++;
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    if (!veins.length || reachedTurnLimit() || (0, import_kolmafia16.myAdventures)() <= 0) return;
    if (!plan) throw new Error("No eligible tool. Equip a mattock or Mer-kin digpick.");
    withGear(plan, () => {
      var consecutiveEmpty = 0;
      var _iterator2 = _createForOfIteratorHelper11(
        veins
      ), _step2;
      try {
        var _loop = function _loop2() {
          var room2 = _step2.value;
          if (reachedTurnLimit() || (0, import_kolmafia16.myAdventures)() <= 0) return 0;
          if (lastBurn !== (0, import_kolmafia16.myTurncount)()) {
            lastBurn = (0, import_kolmafia16.myTurncount)();
            burnExcessMp();
          }
          var pos2 = room2.pos;
          var validate = () => {
            var current2 = map.rooms.get(room2.id);
            if (!current2 || !map.isDiamondVein(current2) || map.poiName(current2) !== map.poiName(room2)) {
              throw new Error("Ineligible diamond vein at " + pos2);
            }
            verifyGear(plan);
          };
          var turn = (0, import_kolmafia16.myTurncount)();
          var adventures = (0, import_kolmafia16.myAdventures)();
          var submitted = false;
          var _loop22 = function _loop23() {
            validate();
            if (args.list) printStop(map, room2, {}, attempt ? "Retrying" : "Visiting");
            try {
              var page2 = (0, import_kolmafia16.visitUrl)("crimbo26.php?action=poi&pos=" + pos2, false);
              var options = (0, import_kolmafia16.handlingChoice)() ? (0, import_kolmafia16.availableChoiceOptions)() : {};
              if ((0, import_kolmafia16.myTurncount)() !== turn || (0, import_kolmafia16.myAdventures)() !== adventures) {
                throw new Error("Unexpected vein opening cost at " + pos2);
              }
              var choices = Object.entries(options).filter(
                (_ref3) => {
                  var _ref4 = _slicedToArray5(_ref3, 2), label = _ref4[1];
                  return /\b(mine|dig|gather|collect|pick up)\b/i.test(String(label)) && !/pick[ -]?axe|crimbonium|leave|walk away|giant|\((?!1(?: adventure)?\))\d/i.test(String(label));
                }
              );
              if (Object.keys(options).length > 0 && choices.length !== 1 || /hell (ruby|rubies|sapphire|hematite|amethyst|emerald)|giant vein/i.test(page2)) {
                (0, import_kolmafia16.print)("No clear ordinary collection option at " + pos2 + ". Stopping. Options: " + JSON.stringify(options), "red");
                return { v: { v: void 0 } };
              }
              if (!choices.length) return 0;
              validate();
              recordVein(log, room2.x, room2.y, () => {
                submitted = true;
                return (0, import_kolmafia16.runChoice)(Number(choices[0][0]));
              });
              return 1;
            } finally {
              (0, import_kolmafia16.visitUrl)("crimbo26.php?action=leave", false);
              if (!submitted && ((0, import_kolmafia16.myTurncount)() !== turn || (0, import_kolmafia16.myAdventures)() !== adventures)) {
                throw new Error("Unexpected vein opening or exit cost at " + pos2);
              }
              if ((0, import_kolmafia16.handlingChoice)() || (0, import_kolmafia16.currentRound)() > 0) throw new Error("Unexpected encounter at " + pos2);
            }
          }, _ret2;
          for (var attempt = 0; attempt < 2; attempt++) {
            _ret2 = _loop22();
            if (_ret2 === 0) continue;
            if (_ret2 === 1) break;
            if (_ret2) return _ret2.v;
          }
          if (submitted) {
            consecutiveEmpty = 0;
          } else {
            skippedVeins++;
            if (args.list || skippedVeins <= 3) (0, import_kolmafia16.print)("Skipping " + pos2 + " after two empty choice lists.", "gray");
            if (++consecutiveEmpty >= 10) {
              (0, import_kolmafia16.print)("10 consecutive unavailable veins. Stopping to avoid repeated requests.", "red");
              return 0;
            }
          }
        }, _ret;
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
          _ret = _loop();
          if (_ret === 0) break;
          if (_ret) return _ret.v;
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
    });
  } finally {
    reportVeins(log);
    if (skippedVeins) (0, import_kolmafia16.print)("Unavailable veins skipped: " + skippedVeins);
    if (demons.length) (0, import_kolmafia16.print)("Neutral Sober Demon turns: " + completed + ". Checked " + checked + ", skipped or unavailable " + (demons.length - completed) + ".");
    (0, import_kolmafia16.print)("Hell diamonds gained: " + ((0, import_kolmafia16.itemAmount)(diamond) - initial) + ". Turns spent: " + ((0, import_kolmafia16.myTurncount)() - start) + ".", "blue");
  }
}

// src/actions/zones.ts
var import_kolmafia17 = require("kolmafia");
function _createForOfIteratorHelper12(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray12(r)) || t && r && "number" == typeof r.length) {
      e && (r = e);
      var _n = 0, F = function F2() {
      };
      return { s: F, n: function n() {
        return _n >= r.length ? { done: true } : { done: false, value: r[_n++] };
      }, e: function e2(r2) {
        throw r2;
      }, f: F };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o, a = true, i = false;
  return { s: function s() {
    e = e.call(r);
  }, n: function n() {
    var r2 = e.next();
    return a = r2.done, r2;
  }, e: function e2(r2) {
    i = true, o = r2;
  }, f: function f() {
    try {
      if (!a) {
        var r2 = e.return;
        if (null != r2 && (r2 = r2.call(e), Object(r2) !== r2)) throw TypeError("iterator result is not an object");
      }
    } finally {
      if (i) throw o;
    }
  } };
}
function _unsupportedIterableToArray12(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray12(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray12(r, a) : void 0;
  }
}
function _arrayLikeToArray12(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
var DUMP_FILE = "crimbo26_poi_dump.tsv";
function dumpRooms(labyrinth) {
  var lines = [
    "# gateTower: id of the guard tower blocking this room",
    "# locked: a guard tower is still blocking it",
    "# used: you already did this POI",
    "id	x	y	element	exits	zone	poiType	poiName	gateTower	locked	used	image"
  ];
  var _iterator = _createForOfIteratorHelper12(
    labyrinth.sortedRooms()
  ), _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      var room = _step.value;
      var fields2 = [
        room.id,
        room.x,
        room.y,
        room.element,
        room.exits,
        room.zoneName.replace(/^The /, ""),
        room.poiType === NO_POI ? "" : POI_TYPES[room.poiType] || room.poiType,
        labyrinth.poiName(room),
        room.gateTower,
        labyrinth.isLocked(room),
        labyrinth.isUsed(room),
        room.image
      ];
      lines.push(fields2.join("	"));
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  (0, import_kolmafia17.bufferToFile)(`${lines.join("\n")}
`, DUMP_FILE);
  (0, import_kolmafia17.print)(`Dumped ${labyrinth.rooms.size} rooms to ${DUMP_FILE}`, "blue");
}

// src/index.ts
function main() {
  var argString = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  Args.fill(args, argString);
  if (args.help) {
    Args.showHelp(args);
    return;
  }
  var elements2 = selectedElements();
  if (args.diamonds && args.element !== void 0) throw new Error("Diamonds only use neutral rooms. Remove element.");
  if (args.currentres && (!args.list || args.maxres || args.visit || args.diamonds || args.scan || args.dump)) {
    throw new Error("Use currentres with a pile list preview only, without maxres.");
  }
  if (args.stats) {
    if (!args.diamonds || args.visit) throw new Error("Use crimbohell diamonds stats without visit.");
    readVeins(true);
    return;
  }
  if (!args.diamonds && (args.stack || args.diamondvalue !== void 0)) {
    throw new Error("stack and diamondvalue require diamonds.");
  }
  if (args.diamondvalue !== void 0 && !(Number.isFinite(args.diamondvalue) && args.diamondvalue > 0)) {
    throw new Error("diamondvalue must be positive.");
  }
  if (args.autores && (!args.visit || args.diamonds || args.scan || args.dump)) {
    throw new Error("Use autores only with visit for gem piles.");
  }
  var labyrinth = new Labyrinth();
  labyrinth.load();
  setTurnLimit(args.turns);
  if (args.maxres && args.visit) {
    throw new Error("maxres is preview-only. Remove visit to plan or remove maxres to collect.");
  }
  if (args.diamonds) {
    if (args.scan || args.dump || args.minres !== void 0 || args.maxres || args.turns !== void 0 && !Number.isInteger(args.turns)) {
      throw new Error("Use diamonds with list, visit, noburn, stack, demonprice, demonbuy, diamondvalue or whole-number turns.");
    }
    if (!Number.isSafeInteger(args.demonprice) || args.demonprice < 0) {
      throw new Error("Use a nonnegative whole Meat value for demonprice.");
    }
    diamondVeins(labyrinth);
  } else if (args.scan) {
    scanPiles(labyrinth, elements2);
  } else if (args.minres !== void 0 && (!Number.isInteger(args.minres) || args.minres < 0)) {
    throw new Error("Use minres with a nonnegative integer for gem collection only.");
  } else if (args.dump) {
    dumpRooms(labyrinth);
  } else {
    visitPiles(labyrinth, elements2);
  }
}
