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
var import_kolmafia21 = require("kolmafia");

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
  `A helper script for the ol' 26 Crimbo. To use these options, you'll want to either say their name eg 'crimbohell dump' or set them to an option such as 'crimbohell targetpoi="Sober Demon"'. You can also set the preferences to set those options`,
  {
    zone: Args.string({
      help: "Initials of a room to find, eg 'pdl' for 'The Polar Dry-Ice Library'. Letters can be in any order, use * or leave one out for any letter. Or the full zone name"
    }),
    targetpoi: Args.strings({
      help: `Comma separated names of the POIs to visit, beware they all take adventures. Can use partial names, but only exact matches & whole words. Eg 'targetpoi="sober demon, meat mound"'`,
      default: [
        "Pile of Spooky Gems",
        "Pile of Sleaze Gems",
        "Pile of Cold Gems",
        "Pile of Hot Gems",
        "Pile of Stench Gems"
      ]
    }),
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
      help: "Filter POI visits and scans by room element.",
      options: [["hot"], ["cold"], ["stench"], ["spooky"], ["sleaze"], ["physical"], ["none"]],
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
      help: "Print planned stops or each actual POI attempt with coordinates and cached requirements.",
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
      help: "Spend turns on selected POIs or farming. Without visit, gem collection only prints an estimate.",
      setting: ""
    }),
    minres: Args.number({
      help: "Collect only gem piles with a known requirement at or above this level.",
      setting: ""
    }),
    dump: Args.flag({
      help: "Dumps all known POI into crimbo26_poi_dump.tsv"
    }),
    farm: Args.string({
      help: "NOT RECOMMENDED: Basic farming of a zone (provide zone initials or name) or guard tower (full name) by spamming saucegeyser, restoring hp, and going into the same zone over and over until one of [defeat, less than 100 mp, no adventures]"
    })
  }
);
function matchesElement(element) {
  return args.element === void 0 || element === (args.element === "none" ? "" : args.element);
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
var GUARD_TOWER = 10;
var Room = /* @__PURE__ */ (function() {
  function Room2(raw) {
    _classCallCheck2(this, Room2);
    this.raw = raw;
  }
  return _createClass2(Room2, [{ key: "id", get: function get2() {
    return this.raw[0];
  } }, { key: "x", get: function get2() {
    return this.id % 1333 - 666;
  } }, { key: "y", get: function get2() {
    return Math.floor(this.id / 1333) - 666;
  } }, { key: "pos", get: function get2() {
    return `${this.x},${this.y}`;
  } }, { key: "element", get: function get2() {
    return ELEMENTS[this.raw[1] & 7];
  } }, {
    key: "exits",
    get: function get2() {
      var exits = this.raw[1] >> 3;
      return ["n", "e", "s", "w"].filter((_, i) => exits & 1 << i).join(",");
    }
    // Same as c26code() on the map
  }, { key: "code", get: function get2() {
    var n = this.raw[2];
    return String.fromCharCode(
      97 + Math.floor(n / 676),
      97 + Math.floor(n / 26) % 26,
      97 + n % 26
    );
  } }, { key: "zoneName", get: function get2() {
    var n = this.raw[2];
    var words = [
      WORDS[`${this.element}_1`][Math.floor(n / 676)],
      WORDS[`${this.element}_2`][Math.floor(n / 26) % 26],
      WORDS["all_3"][n % 26]
    ];
    return `The ${words.map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`).join(" ")}`;
  } }, { key: "poiType", get: function get2() {
    return this.raw[3];
  } }, { key: "customPoiName", get: function get2() {
    return this.raw[4];
  } }, { key: "gateTower", get: function get2() {
    return this.raw[5];
  } }, { key: "image", get: function get2() {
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
  } }, { key: "findZones", value: function findZones(search) {
    search = search.toLowerCase();
    var rooms = this.sortedRooms();
    var posSearch = rooms.filter((room) => room.pos === search);
    if (posSearch.length) {
      return posSearch;
    }
    if (search.length > 3) {
      return rooms.filter(
        (room) => room.zoneName.toLowerCase().includes(search)
      );
    }
    return rooms.filter((room) => {
      var letters = room.code.split("");
      var _iterator2 = _createForOfIteratorHelper2(
        search.split("")
      ), _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
          var letter = _step2.value;
          if (letter === "*") {
            continue;
          }
          var index = letters.indexOf(letter);
          if (index < 0) {
            return false;
          }
          letters.splice(index, 1);
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      return true;
    });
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

// src/actions/mana.ts
var import_kolmafia5 = require("kolmafia");
function burnExcessMp(combat) {
  if (!args.visit || args.noburn || (0, import_kolmafia5.handlingChoice)() || (0, import_kolmafia5.currentRound)() > 0) return;
  var threshold = parseFloat((0, import_kolmafia5.getProperty)("manaBurningThreshold"));
  var trigger = parseFloat((0, import_kolmafia5.getProperty)("manaBurningTrigger"));
  var recovery = parseFloat((0, import_kolmafia5.getProperty)("mpAutoRecovery"));
  var max = (0, import_kolmafia5.myMaxmp)();
  if (!(threshold >= 0) || !(max > 0) || !((0, import_kolmafia5.myMp)() >= Math.floor(trigger * max))) return;
  var minimum = Math.floor(Math.max(threshold, recovery) * max) + 1;
  var reserve = combat ? Math.max(101, minimum) : minimum;
  if (!((0, import_kolmafia5.myMp)() > reserve)) return;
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
    if (!(0, import_kolmafia5.cliExecute)(reserve > minimum ? "burn -" + reserve : "burn extra")) {
      throw new Error("KoLmafia mana burning failed. Stopping before the next visit.");
    }
  } finally {
    Object.keys(saved).forEach((key2) => (0, import_kolmafia5.setProperty)(key2, saved[key2]));
  }
}

// src/actions/farm.ts
var import_kolmafia13 = require("kolmafia");

// node_modules/libram/dist/combat.js
var import_kolmafia10 = require("kolmafia");

// node_modules/libram/dist/lib.js
var import_kolmafia9 = require("kolmafia");

// node_modules/libram/dist/logger.js
var import_kolmafia6 = require("kolmafia");
function _classCallCheck4(a, o) {
  if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties4(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey5(o.key), o);
  }
}
function _createClass4(e, r, t) {
  return r && _defineProperties4(e.prototype, r), t && _defineProperties4(e, t), Object.defineProperty(e, "prototype", { writable: false }), e;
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
    (0, import_kolmafia6.printHtml)(`<b>[Libram Info]</b> ${message}`);
    (0, import_kolmafia6.logprint)(`[Libram] ${message}`);
    return;
  },
  [LogLevels.WARNING]: (message) => {
    (0, import_kolmafia6.printHtml)(`<span style="background: orange; color: white;"><b>[Libram Warning]</b> ${message}</span>`);
    (0, import_kolmafia6.logprint)(`[Libram] ${message}`);
    return;
  },
  [LogLevels.ERROR]: (error) => {
    (0, import_kolmafia6.printHtml)(`<span style="background: red; color: white;"><b>[Libram Error]</b> ${error.toString()}</span>`);
    (0, import_kolmafia6.logprint)(`[Libram] ${error}`);
    return;
  },
  [LogLevels.DEBUG]: (message) => {
    (0, import_kolmafia6.printHtml)(`<span style="background: red; color: white;"><b>[Libram Debug]</b> ${message}</span>`);
    (0, import_kolmafia6.logprint)(`[Libram] ${message}`);
    return;
  }
};
var Logger = /* @__PURE__ */ (function() {
  function Logger2() {
    _classCallCheck4(this, Logger2);
    _defineProperty4(
      this,
      "handlers",
      defaultHandlers
    );
  }
  return _createClass4(Logger2, [{ key: "level", get: function get2() {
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
_defineProperty4(Logger, "currentLevel", LogLevels.ERROR);
var logger_default = new Logger();

// node_modules/libram/dist/property.js
var import_kolmafia7 = require("kolmafia");

// node_modules/libram/dist/propertyTypes.js
var booleanProperties = ["abortOnChoiceWhenNotInChoice", "addChatCommandLine", "addCreationQueue", "addStatusBarToFrames", "allowCloseableDesktopTabs", "allowNegativeTally", "allowNonMoodBurning", "allowSummonBurning", "autoHighlightOnFocus", "broadcastEvents", "cacheMallSearches", "chatBeep", "chatLinksUseRelay", "compactChessboard", "copyAsHTML", "customizedTabs", "debugBuy", "debugConsequences", "debugFoxtrotRemoval", "debugPathnames", "debugTopMenuStyle", "gapProtection", "gitInstallDependencies", "gitShowCommitMessages", "gitUpdateOnLogin", "greenScreenProtection", "guiUsesOneWindow", "hideServerDebugText", "logAcquiredItems", "logBattleAction", "logBrowserInteractions", "logChatMessages", "logChatRequests", "logCleanedHTML", "logDecoratedResponses", "logFamiliarActions", "logGainMessages", "logReadableHTML", "logPreferenceChange", "logMonsterHealth", "logReverseOrder", "logStatGains", "logStatusEffects", "logStatusOnLogin", "macroDebug", "macroLens", "mementoListActive", "mergeHobopolisChat", "printStackOnAbort", "proxySet", "relayAddSounds", "relayAddsCustomCombat", "relayAddsDiscoHelper", "relayAddsGraphicalCLI", "relayAddsQuickScripts", "relayAddsRestoreLinks", "relayAddsUpArrowLinks", "relayAddsUseLinks", "relayAddsWikiLinks", "relayAllowRemoteAccess", "relayBrowserOnly", "relayCacheUncacheable", "relayFormatsChatText", "relayHidesJunkMallItems", "relayMaintainsEffects", "relayMaintainsHealth", "relayMaintainsMana", "relayOverridesImages", "relayRunsAfterAdventureScript", "relayRunsBeforeBattleScript", "relayRunsBeforePVPScript", "relayScriptButtonFirst", "relayTextualizesEffects", "relayTrimsZapList", "relayUsesInlineLinks", "relayUsesIntegratedChat", "relayWarnOnRecoverFailure", "removeMalignantEffects", "retryFailedNetworkRequests", "saveSettingsOnSet", "separateTitleAndMenuBar", "sharePriceData", "showAllRequests", "showExceptionalRequests", "stealthLogin", "svnAlwaysAdd", "svnAlwaysOverwrite", "svnInstallDependencies", "svnShowCommitMessages", "svnUpdateOnLogin", "switchEquipmentForBuffs", "syncAfterSvnUpdate", "useChatToolbar", "useContactsFrame", "useDevServer", "useDockIconBadge", "useHugglerChannel", "useImageCache", "useLastUserAgent", "useSystemTrayIcon", "useTabbedChatFrame", "useToolbars", "useCachedVolcanoMaps", "useZoneComboBox", "verboseSpeakeasy", "verboseFloundry", "wrapLongLines", "_faxDataChanged", "_gitUpdated", "_svnRepoFileFetched", "_svnUpdated", "allowRestWhenFull", "antagonisticSnowmanKitAvailable", "arcadeGameHints", "armoryUnlocked", "ascensionSeedAutomation", "autoForbidIgnoringStores", "autoCraft", "autoQuest", "autoEntangle", "autoGarish", "autoManaRestore", "autoFillMayoMinder", "autoPinkyRing", "autoPlantHardcore", "autoPlantSoftcore", "autoPotionID", "autoRepairBoxServants", "autoSatisfyWithCloset", "autoSatisfyWithCoinmasters", "autoSatisfyWithMall", "autoSatisfyWithNPCs", "autoSatisfyWithStash", "autoSatisfyWithStorage", "autoSatisfyWithShop", "autoSellingShorts", "autoSetConditions", "autoSteal", "autoTuxedo", "backupCameraReverserEnabled", "badMoonEncounter01", "badMoonEncounter02", "badMoonEncounter03", "badMoonEncounter04", "badMoonEncounter05", "badMoonEncounter06", "badMoonEncounter07", "badMoonEncounter08", "badMoonEncounter09", "badMoonEncounter10", "badMoonEncounter11", "badMoonEncounter12", "badMoonEncounter13", "badMoonEncounter14", "badMoonEncounter15", "badMoonEncounter16", "badMoonEncounter17", "badMoonEncounter18", "badMoonEncounter19", "badMoonEncounter20", "badMoonEncounter21", "badMoonEncounter22", "badMoonEncounter23", "badMoonEncounter24", "badMoonEncounter25", "badMoonEncounter26", "badMoonEncounter27", "badMoonEncounter28", "badMoonEncounter29", "badMoonEncounter30", "badMoonEncounter31", "badMoonEncounter32", "badMoonEncounter33", "badMoonEncounter34", "badMoonEncounter35", "badMoonEncounter36", "badMoonEncounter37", "badMoonEncounter38", "badMoonEncounter39", "badMoonEncounter40", "badMoonEncounter41", "badMoonEncounter42", "badMoonEncounter43", "badMoonEncounter44", "badMoonEncounter45", "badMoonEncounter46", "badMoonEncounter47", "badMoonEncounter48", "barrelShrineUnlocked", "batWingsBatHoleEntrance", "batWingsBatratBurrow", "batWingsBeanbatChamber", "batWingsGuanoJunction", "bigBrotherRescued", "blackBartsBootyAvailable", "bondAdv", "bondBeach", "bondBeat", "bondBooze", "bondBridge", "bondDesert", "bondDR", "bondDrunk1", "bondDrunk2", "bondHoney", "bondHP", "bondInit", "bondItem1", "bondItem2", "bondItem3", "bondJetpack", "bondMartiniDelivery", "bondMartiniPlus", "bondMartiniTurn", "bondMeat", "bondMox1", "bondMox2", "bondMPregen", "bondMus1", "bondMus2", "bondMys1", "bondMys2", "bondSpleen", "bondStat", "bondStat2", "bondStealth", "bondStealth2", "bondSymbols", "bondWar", "bondWeapon2", "bondWpn", "bookOfIronyAvailable", "booPeakLit", "bootsCharged", "breakfastCompleted", "burlyBodyguardReceivedBonus", "burrowgrubHiveUsed", "calzoneOfLegendEaten", "candyCaneSwordApartmentBuilding", "candyCaneSwordBlackForest", "candyCaneSwordBowlingAlley", "candyCaneSwordCopperheadClub", "candyCaneSwordDailyDungeon", "candyCaneSwordDefiledCranny", "candyCaneSwordFunHouse", "candyCaneSwordShore", "candyCaneSwordWarFratRoom", "candyCaneSwordWarFratZetas", "candyCaneSwordWarHippyBait", "candyCaneSwordWarHippyLine", "canteenUnlocked", "chaosButterflyThrown", "chatbotScriptExecuted", "chateauAvailable", "chatLiterate", "chatServesUpdates", "checkJackassHardcore", "checkJackassSoftcore", "clanAttacksEnabled", "coldAirportAlways", "considerShadowNoodles", "controlRoomUnlock", "concertVisited", "controlPanel1", "controlPanel2", "controlPanel3", "controlPanel4", "controlPanel5", "controlPanel6", "controlPanel7", "controlPanel8", "controlPanel9", "corralUnlocked", "crAlways", "crimbo23ArmoryAtWar", "crimbo23BarAtWar", "crimbo23CafeAtWar", "crimbo23CottageAtWar", "crimbo23FoundryAtWar", "cyberDatastickCollected", "dailyDungeonDone", "dampOldBootPurchased", "daycareOpen", "deepDishOfLegendEaten", "demonSummoned", "dinseyAudienceEngagement", "dinseyGarbagePirate", "dinseyRapidPassEnabled", "dinseyRollercoasterNext", "dinseySafetyProtocolsLoose", "doghouseBoarded", "dontStopForCounters", "drippingHallUnlocked", "drippyShieldUnlocked", "edUsedLash", "eldritchFissureAvailable", "eldritchHorrorAvailable", "enqueueForConsumption", "errorOnAmbiguousFold", "essenceOfAnnoyanceAvailable", "essenceOfBearAvailable", "expressCardUsed", "falloutShelterChronoUsed", "falloutShelterCoolingTankUsed", "fireExtinguisherBatHoleUsed", "fireExtinguisherChasmUsed", "fireExtinguisherCyrptUsed", "fireExtinguisherDesertUsed", "fireExtinguisherHaremUsed", "fistTeachingsHaikuDungeon", "fistTeachingsPokerRoom", "fistTeachingsBarroomBrawl", "fistTeachingsConservatory", "fistTeachingsBatHole", "fistTeachingsFunHouse", "fistTeachingsMenagerie", "fistTeachingsSlums", "fistTeachingsFratHouse", "fistTeachingsRoad", "fistTeachingsNinjaSnowmen", "flickeringPixel1", "flickeringPixel2", "flickeringPixel3", "flickeringPixel4", "flickeringPixel5", "flickeringPixel6", "flickeringPixel7", "flickeringPixel8", "floristFriarAvailable", "floristFriarChecked", "frAlways", "frCemetaryUnlocked", "friarsBlessingReceived", "frMountainsUnlocked", "frSwampUnlocked", "frVillageUnlocked", "frWoodUnlocked", "getawayCampsiteUnlocked", "ghostPencil1", "ghostPencil2", "ghostPencil3", "ghostPencil4", "ghostPencil5", "ghostPencil6", "ghostPencil7", "ghostPencil8", "ghostPencil9", "gingerAdvanceClockUnlocked", "gingerBlackmailAccomplished", "gingerbreadCityAvailable", "gingerExtraAdventures", "gingerNegativesDropped", "gingerSewersUnlocked", "gingerSubwayLineUnlocked", "gingerRetailUnlocked", "glitchItemAvailable", "grabCloversHardcore", "grabCloversSoftcore", "grandpaUnlockedBlankPrescriptionSheet", "grandpaUnlockedEelSauce", "grandpaUnlockedFishyWand", "grandpaUnlockedGlowingSyringe", "grandpaUnlockedGroupieSpangles", "grandpaUnlockedHairOfTheFish", "grandpaUnlockedHalibut", "grandpaUnlockedHeavilyInvestedInPunFutures", "grandpaUnlockedJellyfishGel", "grandpaUnlockedMarineAquamarine", "grandpaUnlockedMidgetClownfish", "grandpaUnlockedSeaRadish", "grandpaUnlockedTrophyFish", "grandpaUnlockedWaterPoloCap", "grandpaUnlockedWaterPoloMitt", "guideToSafariAvailable", "guyMadeOfBeesDefeated", "hallowienerDefiledNook", "hallowienerGuanoJunction", "hallowienerKnollGym", "hallowienerMadnessBakery", "hallowienerMiddleChamber", "hallowienerOvergrownLot", "hallowienerSkeletonStore", "hallowienerSmutOrcs", "hallowienerSonofaBeach", "hallowienerVolcoino", "hardcorePVPWarning", "harvestBatteriesHardcore", "harvestBatteriesSoftcore", "hasAutumnaton", "hasBartender", "hasChef", "hasCocktailKit", "hasCosmicBowlingBall", "hasDetectiveSchool", "hasMaydayContract", "hasInterestingCoin", "hasOven", "hasRange", "hasShaker", "hasShrunkenHead", "hasSushiMat", "hasTwinkleVision", "haveBoxingDaydreamHardcore", "haveBoxingDaydreamSoftcore", "heartstoneBanishUnlocked", "heartstoneBuffUnlocked", "heartstoneKillUnlocked", "heartstoneLuckUnlocked", "heartstonePalsUnlocked", "heartstoneStunUnlocked", "hermitHax0red", "holidayHalsBookAvailable", "horseryAvailable", "hotAirportAlways", "includeCodpieceGemsInOutfits", "intenseCurrents", "isMerkinGladiatorChampion", "isMerkinHighPriest", "itemBoughtPerAscension637", "itemBoughtPerAscension8266", "itemBoughtPerAscension10790", "itemBoughtPerAscension10794", "itemBoughtPerAscension10795", "itemBoughtPerAscension12293", "itemBoughtPerAscension12298", "itemBoughtPerAscension12299", "itemBoughtPerAscension12300", "itemBoughtPerAscension12301", "itemBoughtPerAscension12303", "itemBoughtPerCharacter6423", "itemBoughtPerCharacter6428", "itemBoughtPerCharacter6429", "kingLiberated", "lastPirateInsult1", "lastPirateInsult2", "lastPirateInsult3", "lastPirateInsult4", "lastPirateInsult5", "lastPirateInsult6", "lastPirateInsult7", "lastPirateInsult8", "lawOfAveragesAvailable", "leafletCompleted", "ledCandleDropped", "libraryCardUsed", "lockPicked", "loginRecoveryHardcore", "loginRecoverySoftcore", "lovebugsUnlocked", "loveTunnelAvailable", "lowerChamberUnlock", "madnessBakeryAvailable", "makeHandheldRadiosHardcore", "makeHandheldRadiosSoftcore", "makePocketWishesHardcore", "makePocketWishesSoftcore", "manualOfNumberologyAvailable", "mappingMonsters", "mapToAnemoneMinePurchased", "mapToKokomoAvailable", "mapToMadnessReefPurchased", "mapToTheDiveBarPurchased", "mapToTheMarinaraTrenchPurchased", "mapToTheSkateParkPurchased", "maraisBeaverUnlock", "maraisCorpseUnlock", "maraisDarkUnlock", "maraisVillageUnlock", "maraisWildlifeUnlock", "maraisWizardUnlock", "maximizerAlwaysCurrent", "maximizerCreateOnHand", "maximizerCurrentMallPrices", "maximizerFoldables", "maximizerIncludeAll", "maximizerNoAdventures", "maximizerUseScope", "merkinElementaryBathroomUnlock", "merkinElementaryJanitorUnlock", "merkinElementaryTeacherUnlock", "middleChamberUnlock", "milkOfMagnesiumActive", "moonTuned", "neverendingPartyAlways", "noncombatForcerActive", "oasisAvailable", "odeBuffbotCheck", "oilPeakLit", "oscusSodaUsed", "outrageousSombreroUsed", "overgrownLotAvailable", "ownsFloristFriar", "ownsReplicaFloristFriar", "ownsSpeakeasy", "pathedSummonsHardcore", "pathedSummonsSoftcore", "permitScriptNotify", "pirateRealmUnlockedAnemometer", "pirateRealmUnlockedBlunderbuss", "pirateRealmUnlockedBreastplate", "pirateRealmUnlockedClipper", "pirateRealmUnlockedCrabsicle", "pirateRealmUnlockedFlag", "pirateRealmUnlockedFork", "pirateRealmUnlockedGoldRing", "pirateRealmUnlockedManOWar", "pirateRealmUnlockedPlushie", "pirateRealmUnlockedRadioRing", "pirateRealmUnlockedRhum", "pirateRealmUnlockedScurvySkillbook", "pirateRealmUnlockedShavingCream", "pirateRealmUnlockedSpyglass", "pirateRealmUnlockedTattoo", "pirateRealmUnlockedThirdCrewmate", "pirateRealmUnlockedTikiSkillbook", "pizzaOfLegendEaten", "popularTartUnlocked", "potatoAlarmClockUsed", "prAlways", "prayedForGlamour", "prayedForProtection", "prayedForVigor", "primaryLabCheerCoreGrabbed", "pumpkinSpiceWhorlUsed", "pyramidBombUsed", "rageGlandVented", "readManualHardcore", "readManualSoftcore", "relayDecorateJsCommands", "relayShowSpoilers", "relayShowWarnings", "rememberDesktopSize", "replicaChateauAvailable", "replicaNeverendingPartyAlways", "replicaWitchessSetAvailable", "requireBoxServants", "requireSewerTestItems", "restUsingCampAwayTent", "restUsingChateau", "ROMOfOptimalityAvailable", "safePickpocket", "schoolOfHardKnocksDiplomaAvailable", "scriptCascadingMenus", "serverAddsCustomCombat", "serverAddsBothCombat", "SHAWARMAInitiativeUnlocked", "showForbiddenStores", "showGainsPerUnit", "showIgnoringStorePrices", "showNoSummonOnly", "showTurnFreeOnly", "shubJigguwattDefeated", "skeletonStoreAvailable", "sleazeAirportAlways", "snojoAvailable", "sortByEffect", "sortByRoom", "spacegateAlways", "spacegateVaccine1", "spacegateVaccine2", "spacegateVaccine3", "spaceInvaderDefeated", "spelunkyHints", "spiceMelangeUsed", "spookyAirportAlways", "stenchAirportAlways", "stopForFixedWanderer", "stopForUltraRare", "styxPixieVisited", "superconductorDefeated", "suppressCyberRealmDarkMode", "suppressCyberRealmGreenImages", "suppressInappropriateNags", "suppressPowerPixellation", "suppressMallPriceCacheMessages", "telegraphOfficeAvailable", "telescopeLookedHigh", "timeTowerAvailable", "trackLightsOut", "uneffectWithHotTub", "universalSeasoningActive", "universalSeasoningAvailable", "useBookOfEverySkillHardcore", "useBookOfEverySkillSoftcore", "useCrimboToysHardcore", "useCrimboToysSoftcore", "verboseMaximizer", "visitLoungeHardcore", "visitLoungeSoftcore", "visitRumpusHardcore", "visitRumpusSoftcore", "voteAlways", "wildfireBarrelCaulked", "wildfireDusted", "wildfireFracked", "wildfirePumpGreased", "wildfireSprinkled", "yearbookCameraPending", "yogUrtDefeated", "youRobotScavenged", "_2002MrStoreCreditsCollected", "_adjustedJokestersWig", "_affirmationCookieEaten", "_affirmationHateUsed", "_airFryerUsed", "_akgyxothUsed", "_alienAnimalMilkUsed", "_alienPlantPodUsed", "_allYearSucker", "_alliedRadioMaterielIntel", "_alliedRadioWildsunBoon", "_aprilShower", "_aprilShowerGlobsCollected", "_aprilShowerLungingThrustSmack", "_aprilShowerNorthernExplosion", "_aprilShowerSimmer", "_armyToddlerCast", "_aug1Cast", "_aug2Cast", "_aug3Cast", "_aug4Cast", "_aug5Cast", "_aug6Cast", "_aug7Cast", "_aug8Cast", "_aug9Cast", "_aug10Cast", "_aug11Cast", "_aug12Cast", "_aug13Cast", "_aug14Cast", "_aug15Cast", "_aug16Cast", "_aug17Cast", "_aug18Cast", "_aug19Cast", "_aug20Cast", "_aug21Cast", "_aug22Cast", "_aug23Cast", "_aug24Cast", "_aug25Cast", "_aug26Cast", "_aug27Cast", "_aug28Cast", "_aug29Cast", "_aug30Cast", "_aug31Cast", "_augTodayCast", "_authorsInkUsed", "_baconMachineUsed", "_bagOfCandy", "_bagOfCandyUsed", "_bagOTricksUsed", "_ballastTurtleUsed", "_ballInACupUsed", "_ballpit", "_barrelPrayer", "_bastilleLastBattleWon", "_bastilleRewardsCollected", "_blackRoseGardenReset", "_blackRoseGardenToday", "_blessingShieldColdReceived", "_blessingShieldHotReceived", "_blessingShieldPhysicalReceived", "_blessingShieldSleazeReceived", "_blessingShieldSpookyReceived", "_blessingShieldStenchReceived", "_brandishMossMedalCast", "_beachCombing", "_bearlyHeard", "_bendHellUsed", "_blackMonolithUsed", "_blankoutUsed", "_bloodBagDoctorBag", "_bloodBagCloake", "_bloodBankIntimidated", "_bloodBankVisited", "_bonersSummoned", "_bookOfEverySkillUsed", "_borrowedTimeUsed", "_bowleggedSwaggerUsed", "_bowlFullOfJellyUsed", "_boxOfHammersUsed", "_brainPreservationFluidUsed", "_brassDreadFlaskUsed", "_cameraUsed", "_canSeekBirds", "_candyCaneSwordBackAlley", "_candyCaneSwordHauntedBedroom", "_candyCaneSwordHauntedLibrary", "_candyCaneSwordLyle", "_candyCaneSwordMadnessBakery", "_candyCaneSwordOvergrownLot", "_candyCaneSwordOvergrownShrine", "_candyCaneSwordPalindome", "_candyCaneSwordSouthOfTheBorder", "_candyCaneSwordSpookyForest", "_carboLoaded", "_cargoPocketEmptied", "_ceciHatUsed", "_chateauDeskHarvested", "_chateauMonsterFought", "_chibiChanged", "_chronerCrossUsed", "_chronerTriggerUsed", "_chubbyAndPlumpUsed", "_circadianRhythmsRecalled", "_circleDrumUsed", "_clanFortuneBuffUsed", "_clanRumpusSpot1Visited", "_clanRumpusSpot2Visited", "_clanRumpusSpot3Visited", "_clanRumpusSpot4Visited", "_clanRumpusSpot5Visited", "_clanRumpusSpot7Visited", "_clanRumpusSpot9Visited", "_claraBellUsed", "_coalPaperweightUsed", "_cocoaDispenserUsed", "_cocktailShakerUsed", "_coldAirportToday", "_coldOne", "_communismUsed", "_confusingLEDClockUsed", "_controlPanelUsed", "_cookbookbatRecipeDrops", "_coolerYetiAdventures", "_corruptedStardustUsed", "_cosmicSixPackConjured", "_crappyCameraUsed", "_creepyVoodooDollUsed", "_crimboPastDailySpecial", "_crimboPastMedicalGruel", "_crimboPastPrizeTurkey", "_crimboPastSmokingPope", "_crimboTraining", "_crimboTree", "_crToday", "_cursedKegUsed", "_cursedMicrowaveUsed", "_cyberTrashCollected", "_dailyDungeonMalwareUsed", "_darkChocolateHeart", "_daycareFights", "_daycareNap", "_daycareSpa", "_daycareToday", "_defectiveTokenChecked", "_defectiveTokenUsed", "_dinseyGarbageDisposed", "_discoKnife", "_distentionPillUsed", "_dnaHybrid", "_docClocksThymeCocktailDrunk", "_douseFoeSuccess", "_drippingHallDoor1", "_drippingHallDoor2", "_drippingHallDoor3", "_drippingHallDoor4", "_drippyCaviarUsed", "_drippyNuggetUsed", "_drippyPilsnerUsed", "_drippyPlumUsed", "_drippyWineUsed", "_eldritchHorrorEvoked", "_eldritchTentacleFought", "_eleventRestEffectGained", "_elfGuardHangoverCureUsed", "_emberingHulkFought", "_entauntaunedToday", "_envyfishEggUsed", "_epicMcTwistUsed", "_essentialTofuUsed", "_etchedHourglassUsed", "_eternalCarBatteryUsed", "_everfullGlassUsed", "_extraGreasySliderEaten", "_eyeAndATwistUsed", "_fancyChessSetUsed", "_falloutShelterSpaUsed", "_fancyHotDogEaten", "_faradayCageRestEffectGained", "_farmerItemsCollected", "_favoriteBirdVisited", "_firedJokestersGun", "_fireExtinguisherRefilled", "_fireStartingKitUsed", "_fireworksShop", "_fireworksShopHatBought", "_fireworksShopEquipmentBought", "_fireworkUsed", "_fishyPipeUsed", "_flagellateFlagonUsed", "_fleekMascaraUsed", "_floundryItemCreated", "_floundryItemUsed", "_freePillKeeperUsed", "_frToday", "_frostyMugUsed", "_fudgeSporkUsed", "_garbageItemChanged", "_giantGnawingBoneUsed", "_gingerBiggerAlligators", "_gingerbreadCityToday", "_gingerbreadClockAdvanced", "_gingerbreadClockVisited", "_gingerbreadColumnDestroyed", "_gingerbreadHouseRestEffectGained", "_gingerbreadMobHitUsed", "_glennGoldenDiceUsed", "_glitchItemImplemented", "_gnollEyeUsed", "_gnomePart", "_governmentPerDiemUsed", "_grimBuff", "_guildManualUsed", "_guzzlrQuestAbandoned", "_hardKnocksDiplomaUsed", "_heartstoneLuckUsed", "_hippyMeatCollected", "_hobbyHorseUsed", "_hodgmansBlanketDrunk", "_holidayFunUsed", "_holoWristCrystal", "_hotAirportToday", "_hungerSauceUsed", "_hyperinflatedSealLungUsed", "_iceHotelRoomsRaided", "_iceSculptureUsed", "_incredibleSelfEsteemCast", "_infernoDiscoVisited", "_infiniteJellyUsed", "_internetDailyDungeonMalwareBought", "_internetGallonOfMilkBought", "_internetPlusOneBought", "_internetPrintScreenButtonBought", "_internetViralVideoBought", "_interviewIsabella", "_interviewMasquerade", "_interviewVlad", "_inquisitorsUnidentifiableObjectUsed", "_interestingCoinHeads", "_ironicMoustache", "_jackassPlumberGame", "_jarlsCheeseSummoned", "_jarlsCreamSummoned", "_jarlsDoughSummoned", "_jarlsEggsSummoned", "_jarlsFruitSummoned", "_jarlsMeatSummoned", "_jarlsPotatoSummoned", "_jarlsVeggiesSummoned", "_jingleBellUsed", "_jukebox", "_kgbFlywheelCharged", "_kgbLeftDrawerUsed", "_kgbOpened", "_kgbRightDrawerUsed", "_kneecappingOrdered", "_kolConSixPackUsed", "_kolhsCutButNotDried", "_kolhsIsskayLikeAnAshtray", "_kolhsPoeticallyLicenced", "_kolhsSchoolSpirited", "_kudzuSaladEaten", "_lastCombatLost", "_lastCombatWon", "_latteBanishUsed", "_latteCopyUsed", "_latteDrinkUsed", "_leafAntEggCrafted", "_leafDayShortenerCrafted", "_leafTattooCrafted", "_leavesJumped", "_legendaryBeat", "_legendaryNoodlesSpleen", "_legendaryPastaWaveCast", "_legendarySpiceGhostFood", "_licenseToChillUsed", "_lightningRodCast", "_lodestoneUsed", "_lookingGlass", "_loveTunnelToday", "_loveTunnelUsed", "_lunchBreak", "_lupineHormonesUsed", "_lyleFavored", "_madLiquorDrunk", "_madTeaParty", "_mafiaMiddleFingerRingUsed", "_managerialManipulationUsed", "_mansquitoSerumUsed", "_mapToACandyRichBlockUsed", "_maydayDropped", "_mayoDeviceRented", "_mayoTankSoaked", "_meatballMachineUsed", "_meatifyMatterUsed", "_milkOfMagnesiumUsed", "_mimeArmyShotglassUsed", "_miniKiwiIntoxicatingSpiritsBought", "_miniKiwiTipiDrop", "_missGravesVermouthDrunk", "_missileLauncherUsed", "_mobiusRingPrimed", "_molehillMountainUsed", "_momFoodReceived", "_mrBurnsgerEaten", "_muffinOrderedToday", "_mulliganStewEaten", "_mushroomGardenVisited", "_mushroomHouseRestEffectGained", "_neverendingPartyToday", "_newYouQuestCompleted", "_olympicSwimmingPool", "_olympicSwimmingPoolItemFound", "_overflowingGiftBasketUsed", "_partyHard", "_pastaAdditive", "_perfectFreezeUsed", "_perfectlyFairCoinUsed", "_petePartyThrown", "_peteRiotIncited", "_photocopyUsed", "_pickyTweezersUsed", "_pickleJuiceDrunk", "_pingPongGame", "_pirateBellowUsed", "_pirateDinghyUsed", "_pirateForkUsed", "_pirateRealmSoldCompass", "_pirateRealmWindicleUsed", "_pixelOrbUsed", "_plumbersMushroomStewEaten", "_pneumaticityPotionUsed", "_porkElfMedicineCabinetUsed", "_porkElfNetiPotUsed", "_porkElfSinkUsed", "_porkElfToiletriesKitUsed", "_porkElfToiletUsed", "_portableSteamUnitUsed", "_pottedTeaTreeUsed", "_prToday", "_psychoJarFilled", "_psychoJarUsed", "_psychokineticHugUsed", "_pumpkinRestEffectGained", "_punchingMirrorUsed", "_rainCoatCast", "_rainStickUsed", "_redwoodRainStickUsed", "_replicaSnowconeTomeUsed", "_replicaResolutionLibramUsed", "_replicaSmithsTomeUsed", "_requestSandwichSucceeded", "_residenceCubeRestEffectGained", "_rhinestonesAcquired", "_saladForkUsed", "_seadentWaveUsed", "_seaJellyHarvested", "_septEmberBalanceChecked", "_setOfJacksUsed", "_sewingKitUsed", "_sexChanged", "_shadowAffinityToday", "_shadowForestLooted", "_shrubDecorated", "_silverDreadFlaskUsed", "_sitCourseCompleted", "_skateBuff1", "_skateBuff2", "_skateBuff3", "_skateBuff4", "_skateBuff5", "_sleazeAirportToday", "_snowballFactoryUsed", "_snowFortRestEffectGained", "_sobrieTeaUsed", "_softwareGlitchTurnReceived", "_sotParcelReturned", "_spacegateMurderbot", "_spacegateRuins", "_spacegateSpant", "_spacegateToday", "_spacegateVaccine", "_spaghettiBreakfast", "_spaghettiBreakfastEaten", "_spinmasterLatheVisited", "_spinningWheel", "_spookyAirportToday", "_stabonicScrollUsed", "_steelyEyedSquintUsed", "_stenchAirportToday", "_stinkyCheeseBanisherUsed", "_strangeStalagmiteUsed", "_streamsCrossed", "_structuralEmberUsed", "_stuffedPocketwatchUsed", "_styxSprayUsed", "_summonAnnoyanceUsed", "_summonCarrotUsed", "_summonResortPassUsed", "_sweetToothUsed", "_syntheticDogHairPillUsed", "_tacoFlierUsed", "_takerSpaceSuppliesDelivered", "_telegraphOfficeToday", "_templeHiddenPower", "_tempuraAirUsed", "_thesisDelivered", "_thunderDownUnderwearCast", "_tiedUpFlamingLeafletFought", "_tiedUpFlamingMonsteraFought", "_tiedUpLeaviathanFought", "_timeSpinnerReplicatorUsed", "_toastSummoned", "_tonicDjinn", "_treasuryEliteMeatCollected", "_treasuryHaremMeatCollected", "_trivialAvocationsGame", "_tryptophanDartUsed", "_turtlePowerCast", "_twelveNightEnergyUsed", "_ultraMegaSourBallUsed", "_unblemishedPearlAnemoneMine", "_unblemishedPearlDiveBar", "_unblemishedPearlMadnessReef", "_unblemishedPearlMarinaraTrench", "_unblemishedPearlTheBriniestDeepests", "_victorSpoilsUsed", "_villainLairCanLidUsed", "_villainLairColorChoiceUsed", "_villainLairDoorChoiceUsed", "_villainLairFirecrackerUsed", "_villainLairSymbologyChoiceUsed", "_villainLairWebUsed", "_vmaskBanisherUsed", "_voraciTeaUsed", "_volcanoItemRedeemed", "_volcanoSuperduperheatedMetal", "_voodooSnuffUsed", "_voteToday", "_VYKEACafeteriaRaided", "_VYKEALoungeRaided", "_walfordQuestStartedToday", "_warbearBankUsed", "_warbearBreakfastMachineUsed", "_warbearGyrocopterUsed", "_warbearSodaMachineUsed", "_waterBalloonBuffGranted", "_waterBalloonHeldByEnemy", "_wildfireBarrelHarvested", "_witchessBuff", "_workshedItemUsed", "_yamBatteryUsed", "_zombieClover", "_preventScurvy", "lockedItem4637", "lockedItem4638", "lockedItem4639", "lockedItem4646", "lockedItem4647", "unknownRecipe3542", "unknownRecipe3543", "unknownRecipe3544", "unknownRecipe3545", "unknownRecipe3546", "unknownRecipe3547", "unknownRecipe3548", "unknownRecipe3749", "unknownRecipe3751", "unknownRecipe4172", "unknownRecipe4173", "unknownRecipe4174", "unknownRecipe5060", "unknownRecipe5061", "unknownRecipe5062", "unknownRecipe5063", "unknownRecipe5064", "unknownRecipe5066", "unknownRecipe5067", "unknownRecipe5069", "unknownRecipe5070", "unknownRecipe5072", "unknownRecipe5073", "unknownRecipe5670", "unknownRecipe5671", "unknownRecipe6501", "unknownRecipe6564", "unknownRecipe6565", "unknownRecipe6566", "unknownRecipe6567", "unknownRecipe6568", "unknownRecipe6569", "unknownRecipe6570", "unknownRecipe6571", "unknownRecipe6572", "unknownRecipe6573", "unknownRecipe6574", "unknownRecipe6575", "unknownRecipe6576", "unknownRecipe6577", "unknownRecipe6578", "unknownRecipe7752", "unknownRecipe7753", "unknownRecipe7754", "unknownRecipe7755", "unknownRecipe7756", "unknownRecipe7757", "unknownRecipe7758", "unknownRecipe10970", "unknownRecipe10971", "unknownRecipe10972", "unknownRecipe10973", "unknownRecipe10974", "unknownRecipe10975", "unknownRecipe10976", "unknownRecipe10977", "unknownRecipe10978", "unknownRecipe10988", "unknownRecipe10989", "unknownRecipe10990", "unknownRecipe10991", "unknownRecipe10992", "unknownRecipe11000"];
var numericProperties = ["coinMasterIndex", "commandBufferLimit", "dailyDeedsVersion", "defaultDropdown1", "defaultDropdown2", "defaultDropdownSplit", "defaultLimit", "fixedThreadPoolSize", "itemManagerIndex", "lastBuffRequestType", "lastGlobalCounterDay", "lastImageCacheClear", "outputBufferLength", "pingDefaultTestPings", "previousUpdateRevision", "relayDelayForSVN", "relaySkillButtonCount", "scriptButtonPosition", "statusDropdown", "svnThreadPoolSize", "toolbarPosition", "_beachTides", "_g9Effect", "8BitBonusTurns", "8BitScore", "addingScrolls", "adventurerMeatsWorldPoints", "affirmationCookiesEaten", "aminoAcidsUsed", "antagonisticSnowmanKitCost", "ascensionSeed", "ascensionsToday", "asolDeferredPoints", "asolPointsPigSkinner", "asolPointsCheeseWizard", "asolPointsJazzAgent", "autoAbortThreshold", "autoAntidote", "autoBuyPriceLimit", "autopsyTweezersUsed", "autumnatonQuestTurn", "availableCandyCredits", "availableDimes", "availableFunPoints", "availableMrStore2002Credits", "availableQuarters", "availableSeptEmbers", "availableStoreCredits", "availableSwagger", "avantGuardPoints", "averageSwagger", "awolMedicine", "awolPointsBeanslinger", "awolPointsCowpuncher", "awolPointsSnakeoiler", "awolDeferredPointsBeanslinger", "awolDeferredPointsCowpuncher", "awolDeferredPointsSnakeoiler", "awolVenom", "bagOTricksCharges", "ballpitBonus", "bankedKarma", "bartenderTurnsUsed", "basementMallPrices", "basementSafetyMargin", "batmanFundsAvailable", "batmanBonusInitialFunds", "batmanTimeLeft", "bearSwagger", "beeCounter", "beGregariousCharges", "beGregariousFightsLeft", "birdformCold", "birdformHot", "birdformRoc", "birdformSleaze", "birdformSpooky", "birdformStench", "blackBartsBootyCost", "blackPuddingsDefeated", "blackForestProgress", "blankOutUsed", "blessingShieldColdTier", "blessingShieldHotTier", "blessingShieldPhysicalTier", "blessingShieldSleazeTier", "blessingShieldSpookyTier", "blessingShieldStenchTier", "bloodweiserDrunk", "bodyguardCharge", "bondPoints", "bondVillainsDefeated", "boneAbacusVictories", "bookOfFactsGummi", "bookOfFactsPinata", "bookOfIronyCost", "booPeakProgress", "borisPoints", "breakableHandling", "breakableHandling1964", "breakableHandling9691", "breakableHandling9692", "breakableHandling9699", "breathitinCharges", "brodenBacteria", "brodenSprinkles", "buffBotMessageDisposal", "buffBotPhilanthropyType", "buffJimmyIngredients", "burnoutsDefeated", "burrowgrubSummonsRemaining", "bwApronMealsEaten", "camelSpit", "camerasUsed", "campAwayDecoration", "candyWitchTurnsUsed", "candyWitchCandyTotal", "carboLoading", "catBurglarBankHeists", "cellarLayout", "charitableDonations", "chasmBridgeProgress", "chefTurnsUsed", "chessboardsCleared", "chibiAlignment", "chibiBirthday", "chibiFitness", "chibiIntelligence", "chibiLastVisit", "chibiSocialization", "chilledToTheBone", "cinchoSaltAndLime", "cinderellaMinutesToMidnight", "cinderellaScore", "clubEmNextWeekMonsterTurn", "cocktailSummons", "commerceGhostCombats", "cookbookbatIngredientsCharge", "controlPanelOmega", "cornucopiasOpened", "cosmicBowlingBallReturnCombats", "cozyCounter6332", "cozyCounter6333", "cozyCounter6334", "craftingClay", "craftingLeather", "craftingPlansCharges", "craftingStraw", "crimbo16BeardChakraCleanliness", "crimbo16BootsChakraCleanliness", "crimbo16BungChakraCleanliness", "crimbo16CrimboHatChakraCleanliness", "crimbo16GutsChakraCleanliness", "crimbo16HatChakraCleanliness", "crimbo16JellyChakraCleanliness", "crimbo16LiverChakraCleanliness", "crimbo16NippleChakraCleanliness", "crimbo16NoseChakraCleanliness", "crimbo16ReindeerChakraCleanliness", "crimbo16SackChakraCleanliness", "crimboTrainingSkill", "crimboTreeDays", "cubelingProgress", "cupidBowFights", "currentExtremity", "currentHedgeMazeRoom", "currentMojoFilters", "currentNunneryMeat", "currentPortalEnergy", "currentReplicaStoreYear", "cursedMagnifyingGlassCount", "cyrptAlcoveEvilness", "cyrptCrannyEvilness", "cyrptNicheEvilness", "cyrptNookEvilness", "cyrptTotalEvilness", "darkGyfftePoints", "dartsThrown", "daycareEquipment", "daycareInstructorItemQuantity", "daycareInstructors", "daycareLastScavenge", "daycareToddlers", "dbNemesisSkill1", "dbNemesisSkill2", "dbNemesisSkill3", "desertExploration", "desktopHeight", "desktopWidth", "dietingPillCharges", "dinseyFilthLevel", "dinseyFunProgress", "dinseyNastyBearsDefeated", "dinseySocialJusticeIProgress", "dinseySocialJusticeIIProgress", "dinseyTouristsFed", "dinseyToxicMultiplier", "doctorBagQuestLights", "doctorBagUpgrades", "dreadScroll1", "dreadScroll2", "dreadScroll3", "dreadScroll4", "dreadScroll5", "dreadScroll6", "dreadScroll7", "dreadScroll8", "dripAdventuresSinceAscension", "drippingHallAdventuresSinceAscension", "drippingTreesAdventuresSinceAscension", "drippyBatsUnlocked", "drippyJuice", "drippyOrbsClaimed", "droneSelfDestructChipsUsed", "drunkenSwagger", "edDefeatAbort", "edPoints", "eldritchTentaclesFought", "electricKoolAidEaten", "elfGratitude", "encountersUntilDMTChoice", "encountersUntilYachtzeeChoice", "encountersUntilNEPChoice", "encountersUntilSRChoice", "ensorceleeLevel", "entauntaunedColdRes", "essenceOfAnnoyanceCost", "essenceOfBearCost", "exerciseLiquidityCharges", "extraRolloverAdventures", "falloutShelterLevel", "familiarSweat", "faxbotTimeout", "fingernailsClipped", "fistSkillsKnown", "flyeredML", "fossilB", "fossilD", "fossilN", "fossilP", "fossilS", "fossilW", "fratboysDefeated", "frenchGuardTurtlesFreed", "funGuyMansionKills", "garbageChampagneCharge", "garbageFireProgress", "garbageShirtCharge", "garbageTreeCharge", "garlandUpgrades", "getsYouDrunkTurnsLeft", "ghostPepperTurnsLeft", "gingerDigCount", "gingerLawChoice", "gingerMuscleChoice", "gingerTrainScheduleStudies", "gladiatorBallMovesKnown", "gladiatorBladeMovesKnown", "gladiatorNetMovesKnown", "glitchItemCost", "glitchItemImplementationCount", "glitchItemImplementationLevel", "glitchSwagger", "gloverPoints", "gnasirProgress", "goldenMrAccessories", "gongPath", "gooseDronesRemaining", "goreCollected", "gourdItemCount", "greyYouPoints", "grimoire1Summons", "grimoire2Summons", "grimoire3Summons", "grimstoneCharge", "guardTurtlesFreed", "guideToSafariCost", "guyMadeOfBeesCount", "guzzlrBronzeDeliveries", "guzzlrDeliveryProgress", "guzzlrGoldDeliveries", "guzzlrPlatinumDeliveries", "haciendaLayout", "hallowiener8BitRealm", "hallowienerCoinspiracy", "handfulOfTipsMeat", "hareMillisecondsSaved", "hareTurnsUsed", "heavyRainsStartingThunder", "heavyRainsStartingRain", "heavyRainsStartingLightning", "heroDonationBoris", "heroDonationJarlsberg", "heroDonationSneakyPete", "hiddenApartmentProgress", "hiddenBowlingAlleyProgress", "hiddenHospitalProgress", "hiddenOfficeProgress", "hiddenTavernUnlock", "highTopPumped", "hippiesDefeated", "holidayHalsBookCost", "holidaySwagger", "homemadeRobotUpgrades", "homebodylCharges", "hpAutoRecovery", "hpAutoRecoveryTarget", "iceSwagger", "intangibleAssetCharges", "intriguingPuzzleBoxStep", "ironicSwagger", "jarlsbergPoints", "juicyGarbageUsed", "jungCharge", "junglePuns", "knownAscensions", "kolhsTotalSchoolSpirited", "lassoTrainingCount", "lastAnticheeseDay", "lastArcadeAscension", "lastBadMoonReset", "lastBangPotionReset", "lastBattlefieldReset", "lastBeardBuff", "lastBreakfast", "lastCartographyBooPeak", "lastCartographyCastleTop", "lastCartographyDarkNeck", "lastCartographyDefiledNook", "lastCartographyFratHouse", "lastCartographyFratHouseVerge", "lastCartographyGuanoJunction", "lastCartographyHauntedBilliards", "lastCartographyHippyCampVerge", "lastCartographyZeppelinProtesters", "lastCastleGroundUnlock", "lastCastleTopUnlock", "lastCellarReset", "lastChanceThreshold", "lastChasmReset", "lastColosseumRoundWon", "lastCouncilVisit", "lastCounterDay", "lastDesertUnlock", "lastDispensaryOpen", "lastDMTDuplication", "lastDwarfFactoryReset", "lastEVHelmetValue", "lastEVHelmetReset", "lastEmptiedStorage", "lastFilthClearance", "lastGoofballBuy", "lastGuildStoreOpen", "lastGuyMadeOfBeesReset", "lastFratboyCall", "lastFriarCeremonyAscension", "lastFriarsElbowNC", "lastFriarsHeartNC", "lastFriarsNeckNC", "lastHippyCall", "lastIslandUnlock", "lastKeyotronUse", "lastKingLiberation", "lastLightsOutTurn", "lastMushroomPlot", "lastMiningReset", "lastNemesisReset", "lastPaperStripReset", "lastPirateEphemeraReset", "lastPirateInsultReset", "lastPlusSignUnlock", "lastQuartetAscension", "lastQuartetRequest", "lastSecondFloorUnlock", "lastShadowForgeUnlockAdventure", "lastKOLHSArtClassUnlockAdventure", "lastKOLHSChemClassUnlockAdventure", "lastKOLHSShopClassUnlockAdventure", "lastSkateParkReset", "lastStillBeatingSpleen", "lastTavernAscension", "lastTavernSquare", "lastTelescopeReset", "lastTempleAdventures", "lastTempleButtonsUnlock", "lastTempleUnlock", "lastThingWithNoNameDefeated", "lastTowelAscension", "lastTr4pz0rQuest", "lastTrainsetConfiguration", "lastVioletFogMap", "lastVoteMonsterTurn", "lastWartDinseyDefeated", "lastWuTangDefeated", "lastYearbookCameraAscension", "lastZapperWand", "lastZapperWandExplosionDay", "lawOfAveragesCost", "legacyPoints", "legendaryNoodlesAmygdala", "legendaryNoodlesSkin", "legendaryNoodlesStomach", "leprecondoLastNeedChange", "libramSummons", "lightsOutAutomation", "louvreDesiredGoal", "louvreGoal", "lovebugsAridDesert", "lovebugsBeachBuck", "lovebugsBooze", "lovebugsChroner", "lovebugsCoinspiracy", "lovebugsCyrpt", "lovebugsFreddy", "lovebugsFunFunds", "lovebugsHoboNickel", "lovebugsItemDrop", "lovebugsMeat", "lovebugsMeatDrop", "lovebugsMoxie", "lovebugsMuscle", "lovebugsMysticality", "lovebugsOilPeak", "lovebugsOrcChasm", "lovebugsPowder", "lovebugsWalmart", "lttQuestDifficulty", "lttQuestStageCount", "manaBurnSummonThreshold", "manaBurningThreshold", "manaBurningTrigger", "manorDrawerCount", "manualOfNumberologyCost", "mapToKokomoCost", "markYourTerritoryCharges", "masksUnlocked", "maximizerMRUSize", "maximizerCombinationLimit", "maximizerEquipmentLevel", "maximizerEquipmentScope", "maximizerMaxPrice", "maximizerPriceLevel", "maxManaBurn", "mayflyExperience", "mayoLevel", "meansuckerPrice", "mechanicalSongbirdProgress", "merkinVocabularyMastery", "miniAdvClass", "miniKiwiAiolisUsed", "miniMartinisDrunk", "mixedBerryJellyUses", "moleTunnelLevel", "momSeaMonkeeProgress", "mothershipProgress", "mpAutoRecovery", "mpAutoRecoveryTarget", "munchiesPillsUsed", "mushroomGardenCropLevel", "nanopolymerSpiderWebsUsed", "nextAprilBandTurn", "nextParanormalActivity", "nextQuantumFamiliarOwnerId", "nextQuantumFamiliarTurn", "noobPoints", "noobDeferredPoints", "noodleSummons", "nsContestants1", "nsContestants2", "nsContestants3", "nuclearAutumnPoints", "numericSwagger", "nunsVisits", "oilPeakProgress", "optimalSwagger", "optimisticCandleProgress", "palindomeDudesDefeated", "parasolUsed", "peaceTurkeyIndex", "pendingMapReflections", "phosphorTracesUses", "pingpongSkill", "pirateRealmPlasticPiratesDefeated", "pirateRealmShipsDestroyed", "pirateRealmStormsEscaped", "pirateSwagger", "plantingDay", "plumberBadgeCost", "plumberCostumeCost", "plumberPoints", "pokefamPoints", "poolSharkCount", "poolSkill", "powerPillProgress", "preworkoutPowderUses", "primaryLabGooIntensity", "prismaticSummons", "procrastinatorLanguageFluency", "promptAboutCrafting", "puzzleChampBonus", "pyramidPosition", "quantumPoints", "reagentSummons", "reanimatorArms", "reanimatorLegs", "reanimatorSkulls", "reanimatorWeirdParts", "reanimatorWings", "recentLocations", "redSnapperProgress", "relayPort", "relocatePygmyJanitor", "relocatePygmyLawyer", "rockinRobinProgress", "romanCandelabraRedCasts", "romanCandelabraBlueCasts", "romanCandelabraYellowCasts", "romanCandelabraGreenCasts", "romanCandelabraPurpleCasts", "ROMOfOptimalityCost", "rumpelstiltskinKidsRescued", "rumpelstiltskinTurnsUsed", "rwbMonsterCount", "safariSwagger", "sausageGrinderUnits", "schoolOfHardKnocksDiplomaCost", "schoolSwagger", "scrapbookCharges", "screechCombats", "scriptMRULength", "seadentConstructKills", "seadentLevel", "seaodesFound", "seaPoints", "SeasoningSwagger", "sexChanges", "shenInitiationDay", "shockingLickCharges", "shrunkenHeadZombieHP", "singleFamiliarRun", "skillBurn3", "skillBurn90", "skillBurn153", "skillBurn154", "skillBurn155", "skillBurn236", "skillBurn237", "skillBurn1019", "skillBurn5017", "skillBurn6014", "skillBurn6015", "skillBurn6016", "skillBurn6020", "skillBurn6021", "skillBurn6022", "skillBurn6023", "skillBurn6024", "skillBurn6026", "skillBurn6028", "skillBurn7323", "skillBurn14008", "skillBurn14028", "skillBurn14038", "skillBurn15011", "skillBurn15028", "skillBurn17005", "skillBurn22034", "skillBurn22035", "skillBurn23301", "skillBurn23302", "skillBurn23303", "skillBurn23304", "skillBurn23305", "skillBurn23306", "skillLevel46", "skillLevel47", "skillLevel48", "skillLevel117", "skillLevel118", "skillLevel121", "skillLevel128", "skillLevel134", "skillLevel135", "skillLevel144", "skillLevel180", "skillLevel188", "skillLevel227", "skillLevel245", "skillLevel7254", "slimelingFullness", "slimelingStacksDropped", "slimelingStacksDue", "smoresEaten", "smutOrcNoncombatProgress", "sneakyPetePoints", "snojoMoxieWins", "snojoMuscleWins", "snojoMysticalityWins", "sourceAgentsDefeated", "sourceEnlightenment", "sourceInterval", "sourcePoints", "sourceTerminalGram", "sourceTerminalPram", "sourceTerminalSpam", "soybeanFuturesEaten", "spaceBabyLanguageFluency", "spacePirateLanguageFluency", "spelunkyNextNoncombat", "spelunkySacrifices", "spelunkyWinCount", "spookyPuttyCopiesMade", "spookyVHSTapeMonsterTurn", "statbotUses", "stockCertificateTurn", "sugarCounter4178", "sugarCounter4179", "sugarCounter4180", "sugarCounter4181", "sugarCounter4182", "sugarCounter4183", "sugarCounter4191", "summonAnnoyanceCost", "sweat", "tacoDanCocktailSauce", "tacoDanFishMeat", "takerSpaceAnchor", "takerSpaceGold", "takerSpaceMast", "takerSpaceRum", "takerSpaceSilk", "takerSpaceSpice", "telescopeUpgrades", "tempuraSummons", "timeposedTopHats", "timeSpinnerMedals", "timesRested", "tomeSummons", "totalCharitableDonations", "toxicAssetCharges", "trainsetPosition", "tryToRememberCharges", "turtleBlessingTurns", "twinPeakProgress", "twoCRSPoints", "unicornHornInflation", "universalSeasoningCost", "usable1HWeapons", "usable1xAccs", "usable2HWeapons", "usable3HWeapons", "usableAccessories", "usableHats", "usableOffhands", "usableOther", "usablePants", "usableShirts", "valueOfAdventure", "valueOfInventory", "vintnerCharge", "vintnerWineLevel", "violetFogGoal", "walfordBucketProgress", "warehouseProgress", "welcomeBackAdv", "wereProfessorBite", "wereProfessorKick", "wereProfessorLiver", "wereProfessorPoints", "wereProfessorRend", "wereProfessorResearchPoints", "wereProfessorStomach", "wereProfessorTransformTurns", "whetstonesUsed", "wolfPigsEvicted", "wolfTurnsUsed", "writingDesksDefeated", "xoSkeleltonXProgress", "xoSkeleltonOProgress", "yearbookCameraAscensions", "yearbookCameraUpgrades", "youRobotBody", "youRobotBottom", "youRobotLeft", "youRobotPoints", "youRobotRight", "youRobotTop", "zeppelinProgress", "zeppelinProtestors", "zigguratLianas", "zombiePoints", "zootSpecimensPrepared", "zootomistPoints", "_absintheDrops", "_abstractionDropsCrown", "_aguaDrops", "_xenomorphCharge", "_alliedRadioDropsUsed", "_ancestralRecallCasts", "_antihangoverBonus", "_aprilShowerDiscoNap", "_aprilBandInstruments", "_aprilBandSaxophoneUses", "_aprilBandTomUses", "_aprilBandTubaUses", "_aprilBandStaffUses", "_aprilBandPiccoloUses", "_archSpadeDigs", "_astralDrops", "_augSkillsCast", "_assertYourAuthorityCast", "_automatedFutureManufactures", "_autumnatonQuests", "_backUpUses", "_badlyRomanticArrows", "_badgerCharge", "_balefulHowlUses", "_banderRunaways", "_baseballInnings", "_bastilleCheese", "_bastilleGames", "_bastilleGameTurn", "_bastilleLastCheese", "_bastilleLockedInScore", "_bastilleVoucherGames", "_bastilleVouchersUsed", "_batWingsCauldronUsed", "_batWingsFreeFights", "_batWingsRestUsed", "_batWingsSwoopUsed", "_bczBloodGeyserCasts", "_bczRefractedGazeCasts", "_bczSweatBulletsCasts", "_bczBloodBathCasts", "_bczDialitupCasts", "_bczSweatEquityCasts", "_bczBloodThinnerCasts", "_bczSpinalTapasCasts", "_bczPheromoneCocktailCasts", "_beanCannonUses", "_bearHugs", "_beerLensDrops", "_bellydancerPickpockets", "_benettonsCasts", "_beretBlastUses", "_beretBoastUses", "_beretBuskingUses", "_birdsSoughtToday", "_bookOfFactsWishes", "_bookOfFactsTatters", "_boomBoxFights", "_boomBoxSongsLeft", "_bootStomps", "_boxingGloveArrows", "_brickoEyeSummons", "_brickoFights", "_campAwayCloudBuffs", "_campAwaySmileBuffs", "_candyEggsDeviled", "_candySummons", "_captainHagnkUsed", "_carnieCandyDrops", "_carnivorousPottedPlantWins", "_carrotNoseDrops", "_catBurglarCharge", "_catBurglarHeistsComplete", "_cheerleaderSteam", "_chestXRayUsed", "_chibiAdventures", "_chipBags", "_chocolateCigarsUsed", "_chocolateCoveredPingPongBallsUsed", "_chocolateSculpturesUsed", "_chocolatesUsed", "_chronolithActivations", "_chronolithNextCost", "_cinchUsed", "_cinchoRests", "_circadianRhythmsAdventures", "_clanFortuneConsultUses", "_clipartSummons", "_clocksUsed", "_cloversPurchased", "_clubEmBattlefieldUsed", "_clubEmNextWeekUsed", "_clubEmTimeUsed", "_coldMedicineConsults", "_coldMedicineEquipmentTaken", "_companionshipCasts", "_concoctionDatabaseRefreshes", "_cookbookbatCrafting", "_cookbookbatCombatsUntilNewQuest", "_cosmicBowlingSkillsUsed", "_crimbo21ColdResistance", "_crimboPastDailySpecialPrice", "_cupOf13sCharges", "_cupOf13sDrops", "_cupOf13sJewels", "_cyberFreeFights", "_cyberZone1Turns", "_cyberZone2Turns", "_cyberZone3Turns", "_dailySpecialPrice", "_dartsLeft", "_daycareGymScavenges", "_daycareRecruits", "_deckCardsDrawn", "_deluxeKlawSummons", "_demandSandwich", "_detectiveCasesCompleted", "_disavowed", "_dnaPotionsMade", "_donhosCasts", "_douseFoeUses", "_dreamJarDrops", "_drunkPygmyBanishes", "_durableDolphinWhistleUsed", "_edDefeats", "_edLashCount", "_eldritchTentaclesFoughtToday", "_elfGuardCookingUsed", "_elronsCasts", "_enamorangs", "_energyCollected", "_ensorcelUsed", "_expertCornerCutterUsed", "_experienceSafariUsed", "_extraTimeUsed", "_favorRareSummons", "_feastUsed", "_feelinTheRhythm", "_feelPrideUsed", "_feelExcitementUsed", "_feelHatredUsed", "_feelLonelyUsed", "_feelNervousUsed", "_feelEnvyUsed", "_feelDisappointedUsed", "_feelSuperiorUsed", "_feelLostUsed", "_feelNostalgicUsed", "_feelPeacefulUsed", "_fingertrapArrows", "_fireExtinguisherCharge", "_fitnessTrackingSteps", "_fragrantHerbsUsed", "_freeBeachWalksUsed", "_frButtonsPressed", "_fudgeWaspFights", "_gapBuffs", "_garbageFireDrops", "_garbageFireDropsCrown", "_generateIronyUsed", "_genieFightsUsed", "_genieWishesUsed", "_gibbererAdv", "_gibbererCharge", "_gingerbreadCityTurns", "_glarkCableUses", "_glitchMonsterFights", "_gnomeAdv", "_godLobsterFights", "_goldenMoneyCharge", "_gongDrops", "_gothKidCharge", "_gothKidFights", "_greyYouAdventures", "_grimBrotherCharge", "_grimFairyTaleDrops", "_grimFairyTaleDropsCrown", "_grimoireConfiscatorSummons", "_grimoireGeekySummons", "_grimstoneMaskDrops", "_grimstoneMaskDropsCrown", "_grooseCharge", "_grooseDrops", "_grubbyWoolDrops", "_guzzlrDeliveries", "_guzzlrGoldDeliveries", "_guzzlrPlatinumDeliveries", "_hareAdv", "_hareCharge", "_heartstoneBanishUsed", "_heartstoneBuffUsed", "_heartstoneKillUsed", "_heartstonePalsUsed", "_heartstoneStunUsed", "_hellsBellChoirDemonsDefeated", "_highTopPumps", "_hipsterAdv", "_hoardedCandyDropsCrown", "_hoboUnderlingSummons", "_holidayMultitaskingUsed", "_holoWristDrops", "_holoWristProgress", "_hoboFortRestEffectsGained", "_hotAshesDrops", "_hotJellyUses", "_hotTubSoaks", "_humanMuskUses", "_iceballUses", "_inigosCasts", "_itemBoughtPerDay12292", "_itemBoughtPerDay12294", "_itemBoughtPerDay12295", "_itemBoughtPerDay12305", "_itemBoughtPerDay12306", "_itemBoughtPerDay12307", "_itemBoughtPerDay12308", "_itemBoughtPerDay12310", "_itemBoughtPerDay12311", "_itemBoughtPerDay12312", "_ironTricornHeadbuttUsed", "_jerksHealthMagazinesUsed", "_jiggleCheese", "_jiggleCream", "_jiggleLife", "_jiggleSteak", "_jitbCharge", "_juneCleaverAdvs", "_juneCleaverFightsLeft", "_juneCleaverEncounters", "_juneCleaverStench", "_juneCleaverSpooky", "_juneCleaverSleaze", "_juneCleaverHot", "_juneCleaverCold", "_juneCleaverSkips", "_jungDrops", "_kgbClicksUsed", "_kgbDispenserUses", "_kgbTranquilizerDartUses", "_klawSummons", "_kloopCharge", "_kloopDrops", "_knuckleboneDrops", "_knuckleboneRests", "_kolhsAdventures", "_kolhsSavedByTheBell", "_lastDailyDungeonRoom", "_lastFitzsimmonsHatch", "_lastMobiusStripTurn", "_lastSausageMonsterTurn", "_lastZomboEye", "_latteRefillsUsed", "_laughingStockCharges", "_laughingStockFruitDropped", "_lawOfAveragesUsed", "_leafblowerML", "_leafLassosCrafted", "_leafMonstersFought", "_leavesBurned", "_legendaryAcornBridgeParts", "_legendaryAcornFruit", "_legendaryAcornFungalReplicas", "_legendaryAcornSeaCows", "_legendaryAcornSeaFruit", "_legendaryAcornsUsed", "_legendaryLasagmbieMana", "_legendaryPastaWandCrafting", "_legendaryVermincelliFreeRats", "_legionJackhammerCrafting", "_leprecondoRearrangements", "_leprecondoFurniture", "_llamaCharge", "_longConUsed", "_lovebugsBeachBuck", "_lovebugsChroner", "_lovebugsCoinspiracy", "_lovebugsFreddy", "_lovebugsFunFunds", "_lovebugsHoboNickel", "_lovebugsWalmart", "_loveChocolatesUsed", "_luckyGoldRingBeachBuck", "_luckyGoldRingBit", "_luckyGoldRingCoinspiracy", "_luckyGoldRingFreddy", "_luckyGoldRingFunFunds", "_luckyGoldRingHoboNickel", "_luckyGoldRingMeat", "_luckyGoldRingRubee", "_luckyGoldRingSandDollar", "_luckyGoldRingVolcoino", "_luckyGoldRingWalmart", "_lynyrdSnareUses", "_machineTunnelsAdv", "_macrometeoriteUses", "_mafiaThumbRingAdvs", "_mapToACandyRichBlockDrops", "_mayamRests", "_mayflowerDrops", "_mayflySummons", "_mcHugeLargeAvalancheUses", "_mcHugeLargeSkiPlowUses", "_mcHugeLargeSlashUses", "_meatCuteUsed", "_meatLoafUsed", "_mediumSiphons", "_meteoriteAdesUsed", "_meteorShowerUses", "_micrometeoriteUses", "_mildEvilPerpetrated", "_mimicEggsDonated", "_mimicEggsObtained", "_miniKiwiDrops", "_miniMartiniDrops", "_mobiusRingPrimedTurn", "_mobiusStripEncounters", "_monkeyPawWishesUsed", "_monsterHabitatsFightsLeft", "_monsterHabitatsRecalled", "_monstersMapped", "_mushroomGardenFights", "_nanorhinoCharge", "_navelRunaways", "_neverendingPartyFreeTurns", "_newYouQuestSharpensDone", "_newYouQuestSharpensToDo", "_nextColdMedicineConsult", "_nextQuantumAlignment", "_nightmareFuelCharges", "_noobSkillCount", "_nuclearStockpileUsed", "_oilExtracted", "_oldSchoolCocktailCraftingUsed", "_olfactionsUsed", "_optimisticCandleDropsCrown", "_oreDropsCrown", "_otoscopeUsed", "_oysterEggsFound", "_pantsgivingBanish", "_pantsgivingCount", "_pantsgivingCrumbs", "_pantsgivingFullness", "_partialTombstonesUsed", "_pasteDrops", "_perilsForeseen", "_peteJukeboxFixed", "_peteJumpedShark", "_petePeeledOut", "_photoBoothEffects", "_photoBoothEquipment", "_pieDrops", "_piePartsCount", "_pirateRealmGold", "_pirateRealmGlue", "_pirateRealmGrog", "_pirateRealmGrub", "_pirateRealmGuns", "_pirateRealmIslandMonstersDefeated", "_pirateRealmSailingTurns", "_pirateRealmShipSpeed", "_pixieCharge", "_pocketProfessorLectures", "_poisonArrows", "_pokeGrowFertilizerDrops", "_poolGames", "_powderedGoldDrops", "_powderedMadnessUses", "_powerfulGloveBatteryPowerUsed", "_powerPillDrops", "_powerPillUses", "_precisionCasts", "_pyramidRestEffectsGained", "_questPartyFairItemsOpened", "_radlibSummons", "_raindohCopiesMade", "_rapidPrototypingUsed", "_raveStealCount", "_reflexHammerUsed", "_resolutionAdv", "_resolutionRareSummons", "_riftletAdv", "_robinEggDrops", "_roboDrops", "_rogueProgramCharge", "_romanticFightsLeft", "_saberForceMonsterCount", "_saberForceUses", "_saberMod", "_saltGrainsConsumed", "_sandwormCharge", "_saplingsPlanted", "_sausageFights", "_sausagesEaten", "_sausagesMade", "_seadentLightningUsed", "_sealFigurineUses", "_sealScreeches", "_sealsSummoned", "_shadowBricksUsed", "_shadowRiftCombats", "_shatteringPunchUsed", "_shortOrderCookCharge", "_shrubCharge", "_slimeVialsHarvested", "_sloppyDinerBeachBucks", "_smilesOfMrA", "_smithsnessSummons", "_smolderingSkeletonsDefeated", "_smoochArmyHQCombats", "_snojoFreeFights", "_snojoParts", "_snokebombUsed", "_snowconeSummons", "_snowglobeDrops", "_snowmanHatPlaceUsed", "_snowSuitCount", "_sourceTerminalDigitizeMonsterCount", "_sourceTerminalDigitizeUses", "_sourceTerminalDuplicateUses", "_sourceTerminalEnhanceUses", "_sourceTerminalExtrudes", "_sourceTerminalPortscanUses", "_spaceFurDropsCrown", "_spacegatePlanetIndex", "_spacegateTurnsLeft", "_spaceJellyfishDrops", "_speakeasyDrinksDrunk", "_speakeasyFreeFights", "_spelunkerCharges", "_spelunkingTalesDrops", "_spikolodonSpikeUses", "_spiritOfTheMountainsAdvs", "_spookyJellyUses", "_stackLumpsUses", "_steamCardDrops", "_stickerSummons", "_stinkyCheeseCount", "_stressBallSqueezes", "_sugarSummons", "_summonResortPassesUsed", "_surprisinglySweetSlashUsed", "_surprisinglySweetStabUsed", "_sweatOutSomeBoozeUsed", "_swordOfSWordsKills", "_swordOfSWordsMonsterChanged", "_taffyRareSummons", "_taffyYellowSummons", "_tearawayPantsAdvs", "_thanksgettingFoodsEaten", "_thingfinderCasts", "_thinknerdPackageDrops", "_thorsPliersCrafting", "_timeHelmetAdv", "_timeCopsFoughtToday", "_timeSpinnerMinutesUsed", "_tokenDrops", "_transponderDrops", "_turkeyBlastersUsed", "_turkeyBooze", "_turkeyMuscle", "_turkeyMyst", "_turkeyMoxie", "_unaccompaniedMinerUsed", "_unblemishedPearlAnemoneMineProgress", "_unblemishedPearlDiveBarProgress", "_unblemishedPearlMadnessReefProgress", "_unblemishedPearlMarinaraTrenchProgress", "_unblemishedPearlTheBriniestDeepestsProgress", "_unconsciousCollectiveCharge", "_universalSeasoningsUsed", "_universeCalculated", "_universeImploded", "_usedReplicaBatoomerang", "_vampyreCloakeFormUses", "_vibratingDemonsDefeated", "_villainLairProgress", "_vitachocCapsulesUsed", "_vmaskAdv", "_voidFreeFights", "_volcanoItem1", "_volcanoItem2", "_volcanoItem3", "_volcanoItemCount1", "_volcanoItemCount2", "_volcanoItemCount3", "_voteFreeFights", "_VYKEACompanionLevel", "_wandOfPigificationUsed", "_warbearAutoAnvilCrafting", "_waterBalloonTossStreak", "_waxGlobDrops", "_whiteRiceDrops", "_witchessFights", "_xoHugsUsed", "_yellowPixelDropsCrown", "_zapCount", "_zombieSmashPocketsUsed", "lastNoncombat15", "lastNoncombat207", "lastNoncombat257", "lastNoncombat270", "lastNoncombat273", "lastNoncombat280", "lastNoncombat283", "lastNoncombat297", "lastNoncombat322", "lastNoncombat323", "lastNoncombat324", "lastNoncombat341", "lastNoncombat343", "lastNoncombat384", "lastNoncombat386", "lastNoncombat391", "lastNoncombat392", "lastNoncombat394", "lastNoncombat405", "lastNoncombat406", "lastNoncombat408", "lastNoncombat439", "lastNoncombat440", "lastNoncombat441", "lastNoncombat450", "lastNoncombat528", "lastNoncombat533", "lastNoncombat539", "lastNoncombat540", "lastNoncombat541", "lastNoncombat588", "lastNoncombat589", "lastNoncombat590", "lastNoncombat591", "lastNoncombat592"];
var monsterProperties = ["beGregariousMonster", "bodyguardChatMonster", "cameraMonster", "chateauMonster", "clubEmNextWeekMonster", "clumsinessGroveBoss", "crappyCameraMonster", "crudeMonster", "enamorangMonster", "envyfishMonster", "glacierOfJerksBoss", "holdHandsMonster", "iceSculptureMonster", "lastCopyableMonster", "lastBlueVsRedNCMonster", "longConMonster", "maelstromOfLoversBoss", "makeFriendsMonster", "merkinLockkeyMonster", "monkeyPointMonster", "motifMonster", "nosyNoseMonster", "olfactedMonster", "photocopyMonster", "rainDohMonster", "romanticTarget", "rufusDesiredEntity", "rwbMonster", "screencappedMonster", "shrunkenHeadZombieMonster", "spookyPuttyMonster", "spookyVHSTapeMonster", "stenchCursedMonster", "superficiallyInterestedMonster", "swordOfSWordsMonster", "waxMonster", "yearbookCameraTarget", "_afterimageMonster", "_beanballMonster", "_chainedRelativityMonster", "_chainedPurpleCandleMonster", "_chainedAfterimageMonster", "_cookbookbatQuestMonster", "_curveballMonster", "_gallapagosMonster", "_jiggleCreamedMonster", "_latteMonster", "_monsterHabitatsMonster", "_nanorhinoBanishedMonster", "_newYouQuestMonster", "_prankCardMonster", "_relativityMonster", "_saberForceMonster", "_screwballMonster", "_skullballMonster", "_sourceTerminalDigitizeMonster", "_trickCoinMonster", "_voteMonster"];
var monsterNumericProperties = ["lastBlueVsRedNCMonster", "swordOfSWordsMonster"];
var locationProperties = ["autumnatonQuestLocation", "currentJunkyardLocation", "doctorBagQuestLocation", "ghostLocation", "guzzlrQuestLocation", "holdHandsLocation", "lastAdventure", "nextAdventure", "nextSpookyravenElizabethRoom", "nextSpookyravenStephenRoom", "rwbLocation", "sourceOracleTarget", "_citizenZone", "_cookbookbatQuestLastLocation", "_floundryBassLocation", "_floundryCarpLocation", "_floundryCodLocation", "_floundryHatchetfishLocation", "_floundryTroutLocation", "_floundryTunaLocation", "_lastPirateRealmIsland", "_seadentWaveZone", "_sotParcelLocation"];
var stringProperties = ["autoLogin", "browserBookmarks", "chatFontSize", "combatHotkey0", "combatHotkey1", "combatHotkey2", "combatHotkey3", "combatHotkey4", "combatHotkey5", "combatHotkey6", "combatHotkey7", "combatHotkey8", "combatHotkey9", "commandBufferGCLI", "commandLineNamespace", "dailyDeedsOptions", "defaultBorderColor", "displayName", "externalEditor", "getBreakfast", "gitConflictPriority", "headerStates", "highlightList", "http.proxyHost", "http.proxyPassword", "http.proxyPort", "http.proxyUser", "https.proxyHost", "https.proxyPassword", "https.proxyPort", "https.proxyUser", "initialDesktop", "initialFrames", "lastRelayUpdate", "lastUserAgent", "lastUsername", "logPreferenceChangeFilter", "loginScript", "loginServerName", "loginWindowLogo", "logoutScript", "pingDefaultTestPage", "pingLatest", "previousNotifyList", "previousUpdateVersion", "saveState", "saveStateActive", "scriptList", "swingLookAndFeel", "userAgent", "8BitColor", "afterAdventureScript", "antiScientificMethod", "ascensionSeedAutomationState", "ascensionSeedCandidates", "autoOlfact", "autoPutty", "autumnatonUpgrades", "backupCameraMode", "banishedMonsters", "banishedPhyla", "banishingShoutMonsters", "baseballTeam", "batmanStats", "batmanZone", "batmanUpgrades", "battleAction", "beachHeadsUnlocked", "beastSkillsAvailable", "beastSkillsKnown", "beforePVPScript", "betweenBattleScript", "blueVsRedTeam", "boomBoxSong", "breakfastAlways", "breakfastHardcore", "breakfastSoftcore", "buffBotCasting", "buyScript", "cargoPocketsEmptied", "cargoPocketScraps", "chatbotScript", "chatPlayerScript", "chibiName", "choiceAdventureScript", "chosenTrip", "clanFortuneReply1", "clanFortuneReply2", "clanFortuneReply3", "clanFortuneWord1", "clanFortuneWord2", "clanFortuneWord3", "coolerYetiMode", "counterScript", "copperheadClubHazard", "crimbo23ArmoryControl", "crimbo23BarControl", "crimbo23CafeControl", "crimbo23CottageControl", "crimbo23FoundryControl", "crimbotChassis", "crimbotArm", "crimbotPropulsion", "crystalBallPredictions", "csServicesPerformed", "currentAstralTrip", "currentDistillateMods", "currentEasyBountyItem", "currentHardBountyItem", "currentHippyStore", "currentJunkyardTool", "currentLlamaForm", "currentMood", "currentPVPSeason", "currentPvpVictories", "currentSpecialBountyItem", "currentSITSkill", "customCombatScript", "cyrusAdjectives", "dailyDungeonRooms", "defaultFlowerLossMessage", "defaultFlowerWinMessage", "demonName1", "demonName2", "demonName3", "demonName4", "demonName5", "demonName6", "demonName7", "demonName8", "demonName9", "demonName10", "demonName11", "demonName12", "demonName13", "demonName14", "demonName14Segments", "demonName15", "dinseyGatorStenchDamage", "dinseyRollercoasterStats", "dreadScrollGuesses", "duckAreasCleared", "duckAreasSelected", "edPiece", "enamorangMonsterTurn", "ensorcelee", "EVEDirections", "everfullDartPerks", "extraCosmeticModifiers", "familiarScript", "flagellateFlagonsActive", "forbiddenStores", "gameProBossSpecialPower", "gooseReprocessed", "grimoireSkillsHardcore", "grimoireSkillsSoftcore", "grimstoneMaskPath", "guzzlrQuestClient", "guzzlrQuestTier", "harvestGardenHardcore", "harvestGardenSoftcore", "heartstoneAttunementMods", "heartstoneAttunementWord", "heartstoneLetters", "holdHandsMonsterCount", "hpAutoRecoveryItems", "intriguingPuzzleBoxOptions", "intriguingPuzzleBoxOutcomes", "invalidBuffMessage", "juneCleaverQueue", "kingLiberatedScript", "lassoTraining", "lastAdventureContainer", "lastAdventureTrail", "lastBangPotion819", "lastBangPotion820", "lastBangPotion821", "lastBangPotion822", "lastBangPotion823", "lastBangPotion824", "lastBangPotion825", "lastBangPotion826", "lastBangPotion827", "lastChanceBurn", "lastChessboard", "lastCombatEnvironments", "lastDwarfDiceRolls", "lastDwarfDigitRunes", "lastDwarfEquipmentRunes", "lastDwarfFactoryItem118", "lastDwarfFactoryItem119", "lastDwarfFactoryItem120", "lastDwarfFactoryItem360", "lastDwarfFactoryItem361", "lastDwarfFactoryItem362", "lastDwarfFactoryItem363", "lastDwarfFactoryItem364", "lastDwarfFactoryItem365", "lastDwarfFactoryItem910", "lastDwarfFactoryItem3199", "lastDwarfOfficeItem3208", "lastDwarfOfficeItem3209", "lastDwarfOfficeItem3210", "lastDwarfOfficeItem3211", "lastDwarfOfficeItem3212", "lastDwarfOfficeItem3213", "lastDwarfOfficeItem3214", "lastDwarfOreRunes", "lastDwarfHopper1", "lastDwarfHopper2", "lastDwarfHopper3", "lastDwarfHopper4", "lastEncounter", "lastMacroError", "lastMessageId", "lastPaperStrip3144", "lastPaperStrip4138", "lastPaperStrip4139", "lastPaperStrip4140", "lastPaperStrip4141", "lastPaperStrip4142", "lastPaperStrip4143", "lastPaperStrip4144", "lastPirateEphemera", "lastPorkoBoard", "lastPorkoPayouts", "lastPorkoExpected", "lastSlimeVial3885", "lastSlimeVial3886", "lastSlimeVial3887", "lastSlimeVial3888", "lastSlimeVial3889", "lastSlimeVial3890", "lastSlimeVial3891", "lastSlimeVial3892", "lastSlimeVial3893", "lastSlimeVial3894", "lastSlimeVial3895", "lastSlimeVial3896", "lastSelectedFaxbot", "lastSuccessfulFaxbot", "latteIngredients", "latteModifier", "latteUnlocks", "ledCandleMode", "legendaryAcornBanishes", "legendaryAcornFungalReplicas", "legendaryAcornsPlanted", "leprecondoCurrentNeed", "leprecondoDiscovered", "leprecondoInstalled", "leprecondoNeedOrder", "libramSkillsHardcore", "libramSkillsSoftcore", "louvreOverride", "lovePotion", "lttQuestName", "maximizerList", "maximizerMRUList", "maximizerLastFilters", "mayoInMouth", "mayoMinderSetting", "merkinCatalogChoices", "merkinQuestPath", "mimicEggMonsters", "mineLayout1", "mineLayout2", "mineLayout3", "mineLayout4", "mineLayout5", "mineLayout6", "mineState1", "mineState2", "mineState3", "mineState4", "mineState5", "mineState6", "mpAutoRecoveryItems", "nextDistillateMods", "nextQuantumFamiliarName", "nextQuantumFamiliarOwner", "noncombatForcers", "nsChallenge2", "nsChallenge3", "nsChallenge4", "nsChallenge5", "nsTowerDoorKeysUsed", "oceanAction", "oceanDestination", "parkaMode", "pastaThrall1", "pastaThrall2", "pastaThrall3", "pastaThrall4", "pastaThrall5", "pastaThrall6", "pastaThrall7", "pastaThrall8", "peteMotorbikeTires", "peteMotorbikeGasTank", "peteMotorbikeHeadlight", "peteMotorbikeCowling", "peteMotorbikeMuffler", "peteMotorbikeSeat", "pieStuffing", "plantingDate", "plantingLength", "plantingScript", "plumberCostumeWorn", "pokefamBoosts", "postAscensionScript", "preAscensionScript", "raveCombo1", "raveCombo2", "raveCombo3", "raveCombo4", "raveCombo5", "raveCombo6", "recoveryScript", "relayChatCLITrigger", "relayCounters", "retroCapeSuperhero", "retroCapeWashingInstructions", "royalty", "rufusQuestTarget", "rufusQuestType", "scriptMRUList", "seahorseName", "shadowLabyrinthGoal", "shadowRiftIngress", "shortOrderCookFamiliars", "shortOrderCookLastDrop", "shrubGarland", "shrubGifts", "shrubLights", "shrubTopper", "shrunkenHeadZombieAbilities", "sideDefeated", "sidequestArenaCompleted", "sidequestFarmCompleted", "sidequestJunkyardCompleted", "sidequestLighthouseCompleted", "sidequestNunsCompleted", "sidequestOrchardCompleted", "skateParkStatus", "snowsuit", "sourceTerminalChips", "sourceTerminalEducate1", "sourceTerminalEducate2", "sourceTerminalEnquiry", "sourceTerminalEducateKnown", "sourceTerminalEnhanceKnown", "sourceTerminalEnquiryKnown", "sourceTerminalExtrudeKnown", "spadingData", "spadingScript", "speakeasyName", "spelunkyStatus", "spelunkyUpgrades", "spookyravenRecipeUsed", "stationaryButton1", "stationaryButton2", "stationaryButton3", "stationaryButton4", "stationaryButton5", "stockCertificateTurns", "streamCrossDefaultTarget", "sweetSynthesisBlacklist", "tavernLayout", "telescope1", "telescope2", "telescope3", "telescope4", "telescope5", "testudinalTeachings", "textColors", "thanksMessage", "tomeSkillsHardcore", "tomeSkillsSoftcore", "trackVoteMonster", "trackedMonsters", "trackedPhyla", "trainsetConfiguration", "umbrellaState", "umdLastObtained", "vintnerWineEffect", "vintnerWineName", "vintnerWineType", "violetFogLayout", "volcanoMaze1", "volcanoMaze2", "volcanoMaze3", "volcanoMaze4", "volcanoMaze5", "walfordBucketItem", "warProgress", "watchedPreferences", "wereProfessorAdvancedResearch", "workteaClue", "yourFavoriteBird", "yourFavoriteBirdMods", "youRobotCPUUpgrades", "zootGraftedMods", "zootMilkCrueltyMods", "zootMilkKindnessMods", "_automatedFutureSide", "_bastilleChoice1", "_bastilleChoice2", "_bastilleChoice3", "_bastilleCurrentStyles", "_bastilleEnemyCastle", "_bastilleEnemyName", "_bastilleLastBattleResults", "_bastilleLastEncounter", "_bastilleOptionsTaken", "_bastilleStats", "_beachHeadsUsed", "_beachLayout", "_beachMinutes", "_birdOfTheDay", "_birdOfTheDayMods", "_bittycar", "_campAwaySmileBuffSign", "_citizenZoneMods", "_cloudTalkMessage", "_cloudTalkSmoker", "_coatOfPaintModifier", "_cupidBowFamiliars", "_currentDartboard", "_curveballFightsLeft", "_cyberZone1Defense", "_cyberZone1Hacker", "_cyberZone1Owner", "_cyberZone2Defense", "_cyberZone2Hacker", "_cyberZone2Owner", "_cyberZone3Defense", "_cyberZone3Hacker", "_cyberZone3Owner", "_deckCardsSeen", "_feastedFamiliars", "_floristPlantsUsed", "_frAreasUnlocked", "_frHoursLeft", "_frMonstersKilled", "_futuristicCollarModifier", "_futuristicHatModifier", "_futuristicShirtModifier", "_horsery", "_horseryCrazyMox", "_horseryCrazyMus", "_horseryCrazyMys", "_horseryCrazyName", "_horseryCurrentName", "_horseryDarkName", "_horseryNormalName", "_horseryPaleName", "_jickJarAvailable", "_jiggleCheesedMonsters", "_lastCombatActions", "_lastCombatStarted", "_legendaryAcornZonesToday", "_locketMonstersFought", "_mayamSymbolsUsed", "_mummeryMods", "_mummeryUses", "_newYouQuestSkill", "_noHatModifier", "_pantogramModifier", "_perilLocations", "_pirateRealmCrewmate", "_pirateRealmCrewmate1", "_pirateRealmCrewmate2", "_pirateRealmCrewmate3", "_pirateRealmShip", "_pottedPowerPlant", "_questESp", "_questPartyFairProgress", "_questPartyFairQuest", "_roboDrinks", "_roninStoragePulls", "_savageBeastMods", "_spacegateAnimalLife", "_spacegateCoordinates", "_spacegateGear", "_spacegateHazards", "_spacegateIntelligentLife", "_spacegatePlanetName", "_spacegatePlantLife", "_stolenAccordions", "_timeSpinnerFoodAvailable", "_trickOrTreatBlock", "_unknownEasyBountyItem", "_unknownHardBountyItem", "_unknownSpecialBountyItem", "_untakenEasyBountyItem", "_untakenHardBountyItem", "_untakenSpecialBountyItem", "_userMods", "_villainLairColor", "_villainLairKey", "_voteLocal1", "_voteLocal2", "_voteLocal3", "_voteLocal4", "_voteMonster1", "_voteMonster2", "_voteModifier", "_VYKEACompanionType", "_VYKEACompanionRune", "_VYKEACompanionName"];
var numericOrStringProperties = ["statusEngineering", "statusGalley", "statusMedbay", "statusMorgue", "statusNavigation", "statusScienceLab", "statusSonar", "statusSpecialOps", "statusWasteProcessing", "choiceAdventure2", "choiceAdventure3", "choiceAdventure4", "choiceAdventure5", "choiceAdventure6", "choiceAdventure7", "choiceAdventure8", "choiceAdventure9", "choiceAdventure10", "choiceAdventure11", "choiceAdventure12", "choiceAdventure14", "choiceAdventure15", "choiceAdventure16", "choiceAdventure17", "choiceAdventure18", "choiceAdventure19", "choiceAdventure20", "choiceAdventure21", "choiceAdventure22", "choiceAdventure23", "choiceAdventure24", "choiceAdventure25", "choiceAdventure26", "choiceAdventure27", "choiceAdventure28", "choiceAdventure29", "choiceAdventure40", "choiceAdventure41", "choiceAdventure42", "choiceAdventure45", "choiceAdventure46", "choiceAdventure47", "choiceAdventure71", "choiceAdventure72", "choiceAdventure73", "choiceAdventure74", "choiceAdventure75", "choiceAdventure76", "choiceAdventure77", "choiceAdventure86", "choiceAdventure87", "choiceAdventure88", "choiceAdventure89", "choiceAdventure90", "choiceAdventure91", "choiceAdventure105", "choiceAdventure106", "choiceAdventure107", "choiceAdventure108", "choiceAdventure109", "choiceAdventure110", "choiceAdventure111", "choiceAdventure112", "choiceAdventure113", "choiceAdventure114", "choiceAdventure115", "choiceAdventure116", "choiceAdventure117", "choiceAdventure118", "choiceAdventure120", "choiceAdventure123", "choiceAdventure125", "choiceAdventure126", "choiceAdventure127", "choiceAdventure129", "choiceAdventure131", "choiceAdventure132", "choiceAdventure135", "choiceAdventure136", "choiceAdventure137", "choiceAdventure138", "choiceAdventure139", "choiceAdventure140", "choiceAdventure141", "choiceAdventure142", "choiceAdventure143", "choiceAdventure144", "choiceAdventure145", "choiceAdventure146", "choiceAdventure147", "choiceAdventure148", "choiceAdventure149", "choiceAdventure151", "choiceAdventure152", "choiceAdventure153", "choiceAdventure154", "choiceAdventure155", "choiceAdventure156", "choiceAdventure157", "choiceAdventure158", "choiceAdventure159", "choiceAdventure160", "choiceAdventure161", "choiceAdventure162", "choiceAdventure163", "choiceAdventure164", "choiceAdventure165", "choiceAdventure166", "choiceAdventure167", "choiceAdventure168", "choiceAdventure169", "choiceAdventure170", "choiceAdventure171", "choiceAdventure172", "choiceAdventure177", "choiceAdventure178", "choiceAdventure180", "choiceAdventure181", "choiceAdventure182", "choiceAdventure184", "choiceAdventure185", "choiceAdventure186", "choiceAdventure187", "choiceAdventure188", "choiceAdventure189", "choiceAdventure191", "choiceAdventure197", "choiceAdventure198", "choiceAdventure199", "choiceAdventure200", "choiceAdventure201", "choiceAdventure202", "choiceAdventure203", "choiceAdventure204", "choiceAdventure205", "choiceAdventure206", "choiceAdventure207", "choiceAdventure208", "choiceAdventure211", "choiceAdventure212", "choiceAdventure213", "choiceAdventure214", "choiceAdventure215", "choiceAdventure216", "choiceAdventure217", "choiceAdventure218", "choiceAdventure219", "choiceAdventure220", "choiceAdventure221", "choiceAdventure222", "choiceAdventure223", "choiceAdventure224", "choiceAdventure225", "choiceAdventure230", "choiceAdventure272", "choiceAdventure273", "choiceAdventure276", "choiceAdventure277", "choiceAdventure278", "choiceAdventure279", "choiceAdventure280", "choiceAdventure281", "choiceAdventure282", "choiceAdventure283", "choiceAdventure284", "choiceAdventure285", "choiceAdventure286", "choiceAdventure287", "choiceAdventure288", "choiceAdventure289", "choiceAdventure290", "choiceAdventure291", "choiceAdventure292", "choiceAdventure293", "choiceAdventure294", "choiceAdventure295", "choiceAdventure296", "choiceAdventure297", "choiceAdventure298", "choiceAdventure299", "choiceAdventure302", "choiceAdventure303", "choiceAdventure304", "choiceAdventure305", "choiceAdventure306", "choiceAdventure307", "choiceAdventure308", "choiceAdventure309", "choiceAdventure310", "choiceAdventure311", "choiceAdventure317", "choiceAdventure318", "choiceAdventure319", "choiceAdventure320", "choiceAdventure321", "choiceAdventure322", "choiceAdventure326", "choiceAdventure327", "choiceAdventure328", "choiceAdventure329", "choiceAdventure330", "choiceAdventure331", "choiceAdventure332", "choiceAdventure333", "choiceAdventure334", "choiceAdventure335", "choiceAdventure336", "choiceAdventure337", "choiceAdventure338", "choiceAdventure339", "choiceAdventure340", "choiceAdventure341", "choiceAdventure342", "choiceAdventure343", "choiceAdventure344", "choiceAdventure345", "choiceAdventure346", "choiceAdventure347", "choiceAdventure348", "choiceAdventure349", "choiceAdventure350", "choiceAdventure351", "choiceAdventure352", "choiceAdventure353", "choiceAdventure354", "choiceAdventure355", "choiceAdventure356", "choiceAdventure357", "choiceAdventure358", "choiceAdventure360", "choiceAdventure361", "choiceAdventure362", "choiceAdventure363", "choiceAdventure364", "choiceAdventure365", "choiceAdventure366", "choiceAdventure367", "choiceAdventure372", "choiceAdventure376", "choiceAdventure387", "choiceAdventure388", "choiceAdventure389", "choiceAdventure390", "choiceAdventure391", "choiceAdventure392", "choiceAdventure393", "choiceAdventure395", "choiceAdventure396", "choiceAdventure397", "choiceAdventure398", "choiceAdventure399", "choiceAdventure400", "choiceAdventure401", "choiceAdventure402", "choiceAdventure403", "choiceAdventure423", "choiceAdventure424", "choiceAdventure425", "choiceAdventure426", "choiceAdventure427", "choiceAdventure428", "choiceAdventure429", "choiceAdventure430", "choiceAdventure431", "choiceAdventure432", "choiceAdventure433", "choiceAdventure435", "choiceAdventure438", "choiceAdventure439", "choiceAdventure442", "choiceAdventure444", "choiceAdventure445", "choiceAdventure446", "choiceAdventure447", "choiceAdventure448", "choiceAdventure449", "choiceAdventure451", "choiceAdventure452", "choiceAdventure453", "choiceAdventure454", "choiceAdventure455", "choiceAdventure456", "choiceAdventure457", "choiceAdventure458", "choiceAdventure460", "choiceAdventure461", "choiceAdventure462", "choiceAdventure463", "choiceAdventure464", "choiceAdventure465", "choiceAdventure467", "choiceAdventure468", "choiceAdventure469", "choiceAdventure470", "choiceAdventure471", "choiceAdventure472", "choiceAdventure473", "choiceAdventure474", "choiceAdventure475", "choiceAdventure477", "choiceAdventure478", "choiceAdventure480", "choiceAdventure483", "choiceAdventure484", "choiceAdventure485", "choiceAdventure486", "choiceAdventure488", "choiceAdventure489", "choiceAdventure490", "choiceAdventure491", "choiceAdventure496", "choiceAdventure497", "choiceAdventure502", "choiceAdventure503", "choiceAdventure504", "choiceAdventure505", "choiceAdventure506", "choiceAdventure507", "choiceAdventure509", "choiceAdventure510", "choiceAdventure511", "choiceAdventure512", "choiceAdventure513", "choiceAdventure514", "choiceAdventure515", "choiceAdventure517", "choiceAdventure518", "choiceAdventure519", "choiceAdventure521", "choiceAdventure522", "choiceAdventure523", "choiceAdventure527", "choiceAdventure528", "choiceAdventure529", "choiceAdventure530", "choiceAdventure531", "choiceAdventure532", "choiceAdventure533", "choiceAdventure534", "choiceAdventure535", "choiceAdventure536", "choiceAdventure538", "choiceAdventure539", "choiceAdventure542", "choiceAdventure543", "choiceAdventure544", "choiceAdventure546", "choiceAdventure548", "choiceAdventure549", "choiceAdventure550", "choiceAdventure551", "choiceAdventure552", "choiceAdventure553", "choiceAdventure554", "choiceAdventure556", "choiceAdventure557", "choiceAdventure558", "choiceAdventure559", "choiceAdventure560", "choiceAdventure561", "choiceAdventure562", "choiceAdventure563", "choiceAdventure564", "choiceAdventure565", "choiceAdventure566", "choiceAdventure567", "choiceAdventure568", "choiceAdventure569", "choiceAdventure571", "choiceAdventure572", "choiceAdventure573", "choiceAdventure574", "choiceAdventure575", "choiceAdventure576", "choiceAdventure577", "choiceAdventure578", "choiceAdventure579", "choiceAdventure581", "choiceAdventure582", "choiceAdventure583", "choiceAdventure584", "choiceAdventure594", "choiceAdventure595", "choiceAdventure596", "choiceAdventure597", "choiceAdventure598", "choiceAdventure599", "choiceAdventure600", "choiceAdventure603", "choiceAdventure604", "choiceAdventure616", "choiceAdventure634", "choiceAdventure640", "choiceAdventure654", "choiceAdventure655", "choiceAdventure656", "choiceAdventure657", "choiceAdventure658", "choiceAdventure664", "choiceAdventure669", "choiceAdventure670", "choiceAdventure671", "choiceAdventure672", "choiceAdventure673", "choiceAdventure674", "choiceAdventure675", "choiceAdventure676", "choiceAdventure677", "choiceAdventure678", "choiceAdventure679", "choiceAdventure681", "choiceAdventure683", "choiceAdventure684", "choiceAdventure685", "choiceAdventure686", "choiceAdventure687", "choiceAdventure688", "choiceAdventure689", "choiceAdventure690", "choiceAdventure691", "choiceAdventure692", "choiceAdventure693", "choiceAdventure694", "choiceAdventure695", "choiceAdventure696", "choiceAdventure697", "choiceAdventure698", "choiceAdventure700", "choiceAdventure701", "choiceAdventure705", "choiceAdventure706", "choiceAdventure707", "choiceAdventure708", "choiceAdventure709", "choiceAdventure710", "choiceAdventure711", "choiceAdventure712", "choiceAdventure713", "choiceAdventure714", "choiceAdventure715", "choiceAdventure716", "choiceAdventure717", "choiceAdventure721", "choiceAdventure725", "choiceAdventure729", "choiceAdventure733", "choiceAdventure737", "choiceAdventure741", "choiceAdventure745", "choiceAdventure749", "choiceAdventure753", "choiceAdventure771", "choiceAdventure778", "choiceAdventure780", "choiceAdventure781", "choiceAdventure783", "choiceAdventure784", "choiceAdventure785", "choiceAdventure786", "choiceAdventure787", "choiceAdventure788", "choiceAdventure789", "choiceAdventure791", "choiceAdventure793", "choiceAdventure794", "choiceAdventure795", "choiceAdventure796", "choiceAdventure797", "choiceAdventure803", "choiceAdventure805", "choiceAdventure808", "choiceAdventure809", "choiceAdventure813", "choiceAdventure815", "choiceAdventure830", "choiceAdventure832", "choiceAdventure833", "choiceAdventure834", "choiceAdventure835", "choiceAdventure837", "choiceAdventure838", "choiceAdventure839", "choiceAdventure840", "choiceAdventure841", "choiceAdventure842", "choiceAdventure851", "choiceAdventure852", "choiceAdventure853", "choiceAdventure854", "choiceAdventure855", "choiceAdventure856", "choiceAdventure857", "choiceAdventure858", "choiceAdventure866", "choiceAdventure873", "choiceAdventure875", "choiceAdventure876", "choiceAdventure877", "choiceAdventure878", "choiceAdventure879", "choiceAdventure880", "choiceAdventure881", "choiceAdventure882", "choiceAdventure888", "choiceAdventure889", "choiceAdventure918", "choiceAdventure919", "choiceAdventure920", "choiceAdventure921", "choiceAdventure923", "choiceAdventure924", "choiceAdventure925", "choiceAdventure926", "choiceAdventure927", "choiceAdventure928", "choiceAdventure929", "choiceAdventure930", "choiceAdventure931", "choiceAdventure932", "choiceAdventure940", "choiceAdventure941", "choiceAdventure942", "choiceAdventure943", "choiceAdventure944", "choiceAdventure945", "choiceAdventure946", "choiceAdventure950", "choiceAdventure955", "choiceAdventure957", "choiceAdventure958", "choiceAdventure959", "choiceAdventure960", "choiceAdventure961", "choiceAdventure962", "choiceAdventure963", "choiceAdventure964", "choiceAdventure965", "choiceAdventure966", "choiceAdventure970", "choiceAdventure973", "choiceAdventure974", "choiceAdventure975", "choiceAdventure976", "choiceAdventure977", "choiceAdventure979", "choiceAdventure980", "choiceAdventure981", "choiceAdventure982", "choiceAdventure983", "choiceAdventure988", "choiceAdventure989", "choiceAdventure993", "choiceAdventure998", "choiceAdventure1000", "choiceAdventure1003", "choiceAdventure1005", "choiceAdventure1006", "choiceAdventure1007", "choiceAdventure1008", "choiceAdventure1009", "choiceAdventure1010", "choiceAdventure1011", "choiceAdventure1012", "choiceAdventure1013", "choiceAdventure1015", "choiceAdventure1016", "choiceAdventure1017", "choiceAdventure1018", "choiceAdventure1019", "choiceAdventure1020", "choiceAdventure1021", "choiceAdventure1022", "choiceAdventure1023", "choiceAdventure1026", "choiceAdventure1027", "choiceAdventure1028", "choiceAdventure1029", "choiceAdventure1030", "choiceAdventure1031", "choiceAdventure1032", "choiceAdventure1033", "choiceAdventure1034", "choiceAdventure1035", "choiceAdventure1036", "choiceAdventure1037", "choiceAdventure1038", "choiceAdventure1039", "choiceAdventure1040", "choiceAdventure1041", "choiceAdventure1042", "choiceAdventure1044", "choiceAdventure1045", "choiceAdventure1046", "choiceAdventure1048", "choiceAdventure1051", "choiceAdventure1052", "choiceAdventure1053", "choiceAdventure1054", "choiceAdventure1055", "choiceAdventure1056", "choiceAdventure1057", "choiceAdventure1059", "choiceAdventure1060", "choiceAdventure1061", "choiceAdventure1062", "choiceAdventure1065", "choiceAdventure1067", "choiceAdventure1068", "choiceAdventure1069", "choiceAdventure1070", "choiceAdventure1071", "choiceAdventure1073", "choiceAdventure1077", "choiceAdventure1080", "choiceAdventure1081", "choiceAdventure1082", "choiceAdventure1083", "choiceAdventure1084", "choiceAdventure1085", "choiceAdventure1091", "choiceAdventure1094", "choiceAdventure1095", "choiceAdventure1096", "choiceAdventure1097", "choiceAdventure1102", "choiceAdventure1106", "choiceAdventure1107", "choiceAdventure1108", "choiceAdventure1110", "choiceAdventure1114", "choiceAdventure1115", "choiceAdventure1116", "choiceAdventure1118", "choiceAdventure1119", "choiceAdventure1120", "choiceAdventure1121", "choiceAdventure1122", "choiceAdventure1123", "choiceAdventure1171", "choiceAdventure1172", "choiceAdventure1173", "choiceAdventure1174", "choiceAdventure1175", "choiceAdventure1193", "choiceAdventure1195", "choiceAdventure1196", "choiceAdventure1197", "choiceAdventure1198", "choiceAdventure1199", "choiceAdventure1202", "choiceAdventure1203", "choiceAdventure1204", "choiceAdventure1205", "choiceAdventure1206", "choiceAdventure1207", "choiceAdventure1208", "choiceAdventure1209", "choiceAdventure1210", "choiceAdventure1211", "choiceAdventure1212", "choiceAdventure1213", "choiceAdventure1214", "choiceAdventure1215", "choiceAdventure1219", "choiceAdventure1222", "choiceAdventure1223", "choiceAdventure1224", "choiceAdventure1225", "choiceAdventure1226", "choiceAdventure1227", "choiceAdventure1228", "choiceAdventure1229", "choiceAdventure1236", "choiceAdventure1237", "choiceAdventure1238", "choiceAdventure1239", "choiceAdventure1240", "choiceAdventure1241", "choiceAdventure1242", "choiceAdventure1243", "choiceAdventure1244", "choiceAdventure1245", "choiceAdventure1246", "choiceAdventure1247", "choiceAdventure1248", "choiceAdventure1249", "choiceAdventure1250", "choiceAdventure1251", "choiceAdventure1252", "choiceAdventure1253", "choiceAdventure1254", "choiceAdventure1255", "choiceAdventure1256", "choiceAdventure1266", "choiceAdventure1280", "choiceAdventure1281", "choiceAdventure1282", "choiceAdventure1283", "choiceAdventure1284", "choiceAdventure1285", "choiceAdventure1286", "choiceAdventure1287", "choiceAdventure1288", "choiceAdventure1289", "choiceAdventure1290", "choiceAdventure1291", "choiceAdventure1292", "choiceAdventure1293", "choiceAdventure1294", "choiceAdventure1295", "choiceAdventure1296", "choiceAdventure1297", "choiceAdventure1298", "choiceAdventure1299", "choiceAdventure1300", "choiceAdventure1301", "choiceAdventure1302", "choiceAdventure1303", "choiceAdventure1304", "choiceAdventure1305", "choiceAdventure1307", "choiceAdventure1310", "choiceAdventure1312", "choiceAdventure1313", "choiceAdventure1314", "choiceAdventure1315", "choiceAdventure1316", "choiceAdventure1317", "choiceAdventure1318", "choiceAdventure1319", "choiceAdventure1321", "choiceAdventure1322", "choiceAdventure1323", "choiceAdventure1324", "choiceAdventure1325", "choiceAdventure1326", "choiceAdventure1327", "choiceAdventure1328", "choiceAdventure1332", "choiceAdventure1333", "choiceAdventure1335", "choiceAdventure1340", "choiceAdventure1341", "choiceAdventure1345", "choiceAdventure1389", "choiceAdventure1392", "choiceAdventure1397", "choiceAdventure1399", "choiceAdventure1405", "choiceAdventure1411", "choiceAdventure1415", "choiceAdventure1427", "choiceAdventure1428", "choiceAdventure1429", "choiceAdventure1430", "choiceAdventure1431", "choiceAdventure1432", "choiceAdventure1433", "choiceAdventure1434", "choiceAdventure1436", "choiceAdventure1460", "choiceAdventure1461", "choiceAdventure1467", "choiceAdventure1468", "choiceAdventure1469", "choiceAdventure1470", "choiceAdventure1471", "choiceAdventure1472", "choiceAdventure1473", "choiceAdventure1474", "choiceAdventure1475", "choiceAdventure1486", "choiceAdventure1487", "choiceAdventure1488", "choiceAdventure1489", "choiceAdventure1491", "choiceAdventure1494", "choiceAdventure1505", "choiceAdventure1528", "choiceAdventure1534", "choiceAdventure1538", "choiceAdventure1539", "choiceAdventure1540", "choiceAdventure1541", "choiceAdventure1542", "choiceAdventure1545", "choiceAdventure1546", "choiceAdventure1547", "choiceAdventure1548", "choiceAdventure1549", "choiceAdventure1550", "choiceAdventure1591", "choiceAdventure1604", "choiceAdventure1605", "choiceAdventure1606", "choiceAdventure1607", "choiceAdventure1608", "choiceAdventure1609", "choiceAdventure1610", "choiceAdventure1611", "choiceAdventure1612", "choiceAdventure1613", "choiceAdventure1614", "choiceAdventure1615", "choiceAdventure1616", "choiceAdventure1617", "choiceAdventure1618", "choiceAdventure1619", "choiceAdventure1620", "choiceAdventure1621", "choiceAdventure1622", "choiceAdventure1623", "choiceAdventure1624", "choiceAdventure1625", "choiceAdventure1626", "choiceAdventure1627", "choiceAdventure1628", "choiceAdventure1629", "choiceAdventure1630", "choiceAdventure1631", "choiceAdventure1632", "choiceAdventure1633", "choiceAdventure1634", "choiceAdventure1635", "choiceAdventure1636"];
var familiarProperties = ["commaFamiliar", "cupidBowLastFamiliar", "nextQuantumFamiliar", "stillsuitFamiliar", "zootGraftedButtCheekLeftFamiliar", "zootGraftedButtCheekRightFamiliar", "zootGraftedFootLeftFamiliar", "zootGraftedFootRightFamiliar", "zootGraftedHandLeftFamiliar", "zootGraftedHandRightFamiliar", "zootGraftedHeadFamiliar", "zootGraftedNippleLeftFamiliar", "zootGraftedNippleRightFamiliar", "zootGraftedShoulderLeftFamiliar", "zootGraftedShoulderRightFamiliar"];
var familiarNumericProperties = ["cupidBowLastFamiliar", "zootGraftedButtCheekLeftFamiliar", "zootGraftedButtCheekRightFamiliar", "zootGraftedFootLeftFamiliar", "zootGraftedFootRightFamiliar", "zootGraftedHandLeftFamiliar", "zootGraftedHandRightFamiliar", "zootGraftedHeadFamiliar", "zootGraftedNippleLeftFamiliar", "zootGraftedNippleRightFamiliar", "zootGraftedShoulderLeftFamiliar", "zootGraftedShoulderRightFamiliar"];
var statProperties = ["nsChallenge1", "snojoSetting"];
var phylumProperties = ["dnaSyringe", "locketPhylum", "redSnapperPhylum", "_circadianRhythmsPhylum"];
var itemProperties = ["commerceGhostItem", "daycareInstructorItem", "doctorBagQuestItem", "dolphinItem", "eweItem", "guzzlrQuestBooze", "implementGlitchItem", "muffinOnOrder", "rufusDesiredArtifact", "rufusDesiredItems", "shenQuestItem", "trapperOre", "_cookbookbatQuestIngredient", "_crimboPastDailySpecialItem", "_dailySpecial", "_pirateRealmCurio"];
var itemNumericProperties = ["daycareInstructorItem", "_crimboPastDailySpecialItem"];
var questProperties = ["questClumsinessGrove", "questDoctorBag", "questECoBucket", "questESlAudit", "questESlBacteria", "questESlCheeseburger", "questESlCocktail", "questESlDebt", "questESlFish", "questESlMushStash", "questESlSalt", "questESlSprinkles", "questESpClipper", "questESpEVE", "questESpFakeMedium", "questESpGore", "questESpJunglePun", "questESpOutOfOrder", "questESpSerum", "questESpSmokes", "questEStFishTrash", "questEStGiveMeFuel", "questEStNastyBears", "questEStSocialJusticeI", "questEStSocialJusticeII", "questEStSuperLuber", "questEStWorkWithFood", "questEStZippityDooDah", "questEUNewYou", "questF01Primordial", "questF02Hyboria", "questF03Future", "questF04Elves", "questF05Clancy", "questG01Meatcar", "questG02Whitecastle", "questG03Ego", "questG04Nemesis", "questG05Dark", "questG06Delivery", "questG07Myst", "questG08Moxie", "questG09Muscle", "questGlacierOfJerks", "questGuzzlr", "questI01Scapegoat", "questI02Beat", "questL02Larva", "questL03Rat", "questL04Bat", "questL05Goblin", "questL06Friar", "questL07Cyrptic", "questL08Trapper", "questL09Topping", "questL10Garbage", "questL11Black", "questL11Business", "questL11Curses", "questL11Desert", "questL11Doctor", "questL11MacGuffin", "questL11Manor", "questL11Palindome", "questL11Pyramid", "questL11Ron", "questL11Shen", "questL11Spare", "questL11Worship", "questL12HippyFrat", "questL12War", "questL13Final", "questL13Warehouse", "questLTTQuestByWire", "questM01Untinker", "questM02Artist", "questM03Bugbear", "questM05Toot", "questM06Gourd", "questM07Hammer", "questM08Baker", "questM09Rocks", "questM10Azazel", "questM11Postal", "questM12Pirate", "questM13Escape", "questM14Bounty", "questM15Lol", "questM16Temple", "questM17Babies", "questM18Swamp", "questM19Hippy", "questM20Necklace", "questM21Dance", "questM22Shirt", "questM23Meatsmith", "questM24Doc", "questM25Armorer", "questM26Oracle", "questMaelstromOfLovers", "questPAGhost", "questRufus", "questS01OldGuy", "questS02Monkees", "_questPartyFair", "_questPirateRealm"];

// node_modules/libram/dist/propertyTyping.js
var booleanPropertiesSet = new Set(booleanProperties);
var numericPropertiesSet = new Set(numericProperties);
var numericOrStringPropertiesSet = new Set(numericOrStringProperties);
var stringPropertiesSet = new Set(stringProperties);
var locationPropertiesSet = new Set(locationProperties);
var monsterPropertiesSet = new Set(monsterProperties);
var familiarPropertiesSet = new Set(familiarProperties);
var statPropertiesSet = new Set(statProperties);
var phylumPropertiesSet = new Set(phylumProperties);
var itemPropertiesSet = new Set(itemProperties);
var questPropertiesSet = new Set(questProperties);
function isBooleanProperty(property) {
  return booleanPropertiesSet.has(property);
}
function isNumericProperty(property) {
  return numericPropertiesSet.has(property);
}
function isNumericOrStringProperty(property) {
  return numericOrStringPropertiesSet.has(property);
}
function isStringProperty(property) {
  return stringPropertiesSet.has(property);
}
function isLocationProperty(property) {
  return locationPropertiesSet.has(property);
}
function isMonsterProperty(property) {
  return monsterPropertiesSet.has(property);
}
function isFamiliarProperty(property) {
  return familiarPropertiesSet.has(property);
}
function isStatProperty(property) {
  return statPropertiesSet.has(property);
}
function isPhylumProperty(property) {
  return phylumPropertiesSet.has(property);
}
function isItemProperty(property) {
  return itemPropertiesSet.has(property);
}
function isQuestProperty(property) {
  return questPropertiesSet.has(property);
}

// node_modules/libram/dist/property.js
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
      _defineProperty5(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys3(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _callSpread(a, e, l) {
  return a.apply(e, l);
}
function _toConsumableArray4(r) {
  var a = _iterableToArray4(r);
  return a === r ? _arrayLikeToArray4(r) : a || _unsupportedIterableToArray4(r) || _nonIterableSpread4();
}
function _nonIterableSpread4() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArray4(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done; ) o.push(t.value);
    return o;
  }
}
function _classCallCheck5(a, o) {
  if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties5(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey6(o.key), o);
  }
}
function _createClass5(e, r, t) {
  return r && _defineProperties5(e.prototype, r), t && _defineProperties5(e, t), Object.defineProperty(e, "prototype", { writable: false }), e;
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
function _slicedToArray2(r, e) {
  return _iterableToArrayLimit2(r, e) || _unsupportedIterableToArray4(r, e) || _nonIterableRest2();
}
function _nonIterableRest2() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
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
var createPropertyGetter = (transform) => (property, default_) => {
  var value = (0, import_kolmafia7.getProperty)(property);
  if (default_ !== void 0 && value === "") {
    return default_;
  }
  return transform(value, property);
};
function createMafiaClassPropertyGetter(Type, toType) {
  var numericPropertyNames = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [];
  return createPropertyGetter((value, property) => {
    if (value === "")
      return null;
    var v = numericPropertyNames.includes(property) ? value.match(/^[0-9]+$/) ? toType(parseInt(value)) : null : toType(value);
    return v === Type.none ? null : v;
  });
}
var getString = createPropertyGetter((value) => value);
var getCommaSeparated = createPropertyGetter((value) => value.split(/, ?/));
var getBoolean = createPropertyGetter((value) => value === "true");
var getNumber = createPropertyGetter((value) => Number(value));
var getBounty = createMafiaClassPropertyGetter(import_kolmafia7.Bounty, import_kolmafia7.toBounty);
var getClass = createMafiaClassPropertyGetter(import_kolmafia7.Class, import_kolmafia7.toClass);
var getCoinmaster = createMafiaClassPropertyGetter(import_kolmafia7.Coinmaster, import_kolmafia7.toCoinmaster);
var getEffect = createMafiaClassPropertyGetter(import_kolmafia7.Effect, import_kolmafia7.toEffect);
var getElement = createMafiaClassPropertyGetter(import_kolmafia7.Element, import_kolmafia7.toElement);
var getFamiliar = createMafiaClassPropertyGetter(import_kolmafia7.Familiar, import_kolmafia7.toFamiliar, familiarNumericProperties);
var getItem = createMafiaClassPropertyGetter(import_kolmafia7.Item, import_kolmafia7.toItem, itemNumericProperties);
var getLocation = createMafiaClassPropertyGetter(import_kolmafia7.Location, import_kolmafia7.toLocation);
var getMonster = createMafiaClassPropertyGetter(import_kolmafia7.Monster, import_kolmafia7.toMonster, monsterNumericProperties);
var getPhylum = createMafiaClassPropertyGetter(import_kolmafia7.Phylum, import_kolmafia7.toPhylum);
var getServant = createMafiaClassPropertyGetter(import_kolmafia7.Servant, import_kolmafia7.toServant);
var getSkill = createMafiaClassPropertyGetter(import_kolmafia7.Skill, import_kolmafia7.toSkill);
var getSlot = createMafiaClassPropertyGetter(import_kolmafia7.Slot, import_kolmafia7.toSlot);
var getStat = createMafiaClassPropertyGetter(import_kolmafia7.Stat, import_kolmafia7.toStat);
var getThrall = createMafiaClassPropertyGetter(import_kolmafia7.Thrall, import_kolmafia7.toThrall);
function get(property, _default) {
  var value = getString(property);
  if (isBooleanProperty(property)) {
    return getBoolean(property, _default) ?? false;
  } else if (isNumericProperty(property)) {
    return getNumber(property, _default) ?? 0;
  } else if (isNumericOrStringProperty(property)) {
    return value.match(/^\d+$/) ? parseInt(value) : value;
  } else if (isLocationProperty(property)) {
    return getLocation(property, _default);
  } else if (isMonsterProperty(property)) {
    return getMonster(property, _default);
  } else if (isFamiliarProperty(property)) {
    return getFamiliar(property, _default);
  } else if (isStatProperty(property)) {
    return getStat(property, _default);
  } else if (isPhylumProperty(property)) {
    return getPhylum(property, _default);
  } else if (isItemProperty(property)) {
    return getItem(property, _default);
  } else if (isQuestProperty(property) || isStringProperty(property)) {
    return value === "" && _default !== void 0 ? _default : value;
  }
  if (_default instanceof import_kolmafia7.Location) {
    return getLocation(property, _default);
  } else if (_default instanceof import_kolmafia7.Monster) {
    return getMonster(property, _default);
  } else if (_default instanceof import_kolmafia7.Familiar) {
    return getFamiliar(property, _default);
  } else if (_default instanceof import_kolmafia7.Stat) {
    return getStat(property, _default);
  } else if (_default instanceof import_kolmafia7.Phylum) {
    return getPhylum(property, _default);
  } else if (_default instanceof import_kolmafia7.Item) {
    return getItem(property, _default);
  } else if (typeof _default === "boolean") {
    return value === "true" ? true : value === "false" ? false : _default;
  } else if (typeof _default === "number") {
    return value === "" ? _default : parseInt(value);
  } else if (value === "") {
    return _default === void 0 ? "" : _default;
  } else {
    return value;
  }
}
function _set(property, value) {
  var stringValue = value === null ? "" : value.toString();
  (0, import_kolmafia7.setProperty)(property, stringValue);
  return value;
}
var PropertiesManager = /* @__PURE__ */ (function() {
  function PropertiesManager2() {
    _classCallCheck5(this, PropertiesManager2);
    _defineProperty5(
      this,
      "properties",
      {}
    );
  }
  return _createClass5(PropertiesManager2, [{
    key: "storedValues",
    get: function get2() {
      return this.properties;
    }
    /**
     * Sets a collection of properties to the given values, storing the old values.
     *
     * @param propertiesToSet A Properties object, keyed by property name.
     */
  }, {
    key: "set",
    value: function set(propertiesToSet) {
      for (var _i2 = 0, _Object$entries2 = Object.entries(propertiesToSet); _i2 < _Object$entries2.length; _i2++) {
        var _Object$entries2$_i = _slicedToArray2(_Object$entries2[_i2], 2), propertyName = _Object$entries2$_i[0], propertyValue = _Object$entries2$_i[1];
        if (!(propertyName in this.properties)) {
          this.properties[propertyName] = (0, import_kolmafia7.propertyExists)(propertyName) ? getString(propertyName) : PropertiesManager2.EMPTY_PREFERENCE;
        }
        _set(propertyName, propertyValue);
      }
    }
    /**
     * Sets a collection of choice adventure properties to the given values, storing the old values.
     *
     * @param choicesToSet An object keyed by choice adventure number.
     */
  }, {
    key: "setChoices",
    value: function setChoices(choicesToSet) {
      this.set(Object.fromEntries(Object.entries(choicesToSet).map(
        (_ref5) => {
          var _ref6 = _slicedToArray2(_ref5, 2), choiceNumber = _ref6[0], choiceValue = _ref6[1];
          return [
            `choiceAdventure${choiceNumber}`,
            choiceValue
          ];
        }
      )));
    }
    /**
     * Sets a single choice adventure property to the given value, storing the old value.
     *
     * @param choiceToSet The number of the choice adventure to set the property for.
     * @param value The value to assign to that choice adventure.
     */
  }, {
    key: "setChoice",
    value: function setChoice(choiceToSet, value) {
      this.setChoices({ [choiceToSet]: value });
    }
    /**
     * Resets the given properties to their original stored value. Does not delete entries from the manager.
     *
     * @param properties Collection of properties to reset.
     */
  }, {
    key: "reset",
    value: function reset() {
      for (var _len = arguments.length, properties = new Array(_len), _key = 0; _key < _len; _key++) {
        properties[_key] = arguments[_key];
      }
      for (var _i3 = 0, _properties = properties; _i3 < _properties.length; _i3++) {
        var property = _properties[_i3];
        if (!(property in this.properties))
          continue;
        var value = this.properties[property];
        if (value === PropertiesManager2.EMPTY_PREFERENCE) {
          (0, import_kolmafia7.removeProperty)(property);
        } else {
          _set(property, value);
        }
      }
    }
    /**
     * Iterates over all stored values, setting each property back to its original stored value. Does not delete entries from the manager.
     */
  }, {
    key: "resetAll",
    value: function resetAll() {
      _callSpread(this.reset, this, _toConsumableArray4(Object.keys(this.properties)));
    }
    /**
     * Stops storing the original values of inputted properties.
     *
     * @param properties Properties for the manager to forget.
     */
  }, {
    key: "clear",
    value: function clear() {
      for (var _len2 = arguments.length, properties = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        properties[_key2] = arguments[_key2];
      }
      for (var _i4 = 0, _properties2 = properties; _i4 < _properties2.length; _i4++) {
        var property = _properties2[_i4];
        if (this.properties[property]) {
          delete this.properties[property];
        }
      }
    }
    /**
     * Clears all properties.
     */
  }, {
    key: "clearAll",
    value: function clearAll() {
      this.properties = {};
    }
    /**
     * Increases a numeric property to the given value if necessary.
     *
     * @param property The numeric property we want to potentially raise.
     * @param value The minimum value we want that property to have.
     * @returns Whether we needed to change the property.
     */
  }, {
    key: "setMinimumValue",
    value: function setMinimumValue(property, value) {
      if (get(property, 0) < value) {
        this.set({ [property]: value });
        return true;
      }
      return false;
    }
    /**
     * Decrease a numeric property to the given value if necessary.
     *
     * @param property The numeric property we want to potentially lower.
     * @param value The maximum value we want that property to have.
     * @returns Whether we needed to change the property.
     */
  }, {
    key: "setMaximumValue",
    value: function setMaximumValue(property, value) {
      if (get(property, 0) > value) {
        this.set({ [property]: value });
        return true;
      }
      return false;
    }
    /**
     * Creates a new PropertiesManager with identical stored values to this one.
     *
     * @returns A new PropertiesManager, with identical stored values to this one.
     */
  }, {
    key: "clone",
    value: function clone() {
      var newGuy = new PropertiesManager2();
      newGuy.properties = this.storedValues;
      return newGuy;
    }
    /**
     * Clamps a numeric property, modulating it up or down to fit within a specified range
     *
     * @param property The numeric property to clamp
     * @param min The lower bound for what we want the property to be allowed to be.
     * @param max The upper bound for what we want the property to be allowed to be.
     * @returns Whether we ended up changing the property or not.
     */
  }, {
    key: "clamp",
    value: function clamp2(property, min, max) {
      if (max < min)
        return false;
      var start = get(property);
      this.setMinimumValue(property, min);
      this.setMaximumValue(property, max);
      return start !== get(property);
    }
    /**
     * Determines whether this PropertiesManager has identical stored values to another.
     *
     * @param other The PropertiesManager to compare to this one.
     * @returns Whether their StoredValues are identical.
     */
  }, {
    key: "equals",
    value: function equals(other) {
      var thisProps = Object.entries(this.storedValues);
      var otherProps = new Map(Object.entries(other.storedValues));
      if (thisProps.length !== otherProps.size)
        return false;
      for (var _i5 = 0, _thisProps = thisProps; _i5 < _thisProps.length; _i5++) {
        var _thisProps$_i = _slicedToArray2(_thisProps[_i5], 2), propertyName = _thisProps$_i[0], propertyValue = _thisProps$_i[1];
        if (otherProps.get(propertyName) === propertyValue)
          return false;
      }
      return true;
    }
    /**
     * Merges a PropertiesManager onto this one, letting the input win in the event that both PropertiesManagers have a value stored.
     *
     * @param other The PropertiesManager to be merged onto this one.
     * @returns A new PropertiesManager with stored values from both its parents.
     */
  }, {
    key: "merge",
    value: function merge(other) {
      var newGuy = new PropertiesManager2();
      newGuy.properties = _objectSpread3(_objectSpread3({}, this.properties), other.properties);
      return newGuy;
    }
    /**
     * Merges an arbitrary collection of PropertiesManagers, letting the rightmost PropertiesManager win in the event of verlap.
     *
     * @param mergees The PropertiesManagers to merge together.
     * @returns A PropertiesManager that is just an amalgam of all the constituents.
     */
  }], [{ key: "merge", value: function merge() {
    for (var _len3 = arguments.length, mergees = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
      mergees[_key3] = arguments[_key3];
    }
    if (mergees.length === 0)
      return new PropertiesManager2();
    return mergees.reduce((a, b) => a.merge(b));
  } }]);
})();
_defineProperty5(PropertiesManager, "EMPTY_PREFERENCE", /* @__PURE__ */ Symbol("empty preference"));

// node_modules/libram/dist/template-string.js
var import_kolmafia8 = require("kolmafia");

// node_modules/libram/dist/utils.js
function _createForOfIteratorHelper4(r, t) {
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
function _toConsumableArray5(r) {
  var a = _iterableToArray5(r);
  return a === r ? _arrayLikeToArray5(r) : a || _unsupportedIterableToArray5(r) || _nonIterableSpread5();
}
function _nonIterableSpread5() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray5(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray5(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray5(r, a) : void 0;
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
function _arrayLikeToArray5(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function setEqual(a, b) {
  var sortedA = _toConsumableArray5(a).sort();
  var sortedB = _toConsumableArray5(b).sort();
  return a.length === b.length && sortedA.every((item, index) => item === sortedB[index]);
}
function splitByCommasWithEscapes(str) {
  var returnValue = [];
  var ignoreNext = false;
  var currentString = "";
  var _iterator2 = _createForOfIteratorHelper4(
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
    (0, import_kolmafia8.print)(`${match[0]}; if you're certain that this ${Type.name} exists and is spelled correctly, please update KoLMafia`, "red");
  } else {
    (0, import_kolmafia8.print)(message);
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
    (0, import_kolmafia8.abort)();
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
    (0, import_kolmafia8.abort)();
  };
  tagFunction.all = () => Type.all();
  return tagFunction;
};
var $bounty = createSingleConstant(import_kolmafia8.Bounty, import_kolmafia8.toBounty);
var $bounties = createPluralConstant(import_kolmafia8.Bounty);
var $class = createSingleConstant(import_kolmafia8.Class, import_kolmafia8.toClass);
var $classes = createPluralConstant(import_kolmafia8.Class);
var $coinmaster = createSingleConstant(import_kolmafia8.Coinmaster, import_kolmafia8.toCoinmaster);
var $coinmasters = createPluralConstant(import_kolmafia8.Coinmaster);
var $effect = createSingleConstant(import_kolmafia8.Effect, import_kolmafia8.toEffect);
var $effects = createPluralConstant(import_kolmafia8.Effect);
var $element = createSingleConstant(import_kolmafia8.Element, import_kolmafia8.toElement);
var $elements = createPluralConstant(import_kolmafia8.Element);
var $familiar = createSingleConstant(import_kolmafia8.Familiar, import_kolmafia8.toFamiliar);
var $familiars = createPluralConstant(import_kolmafia8.Familiar);
var $item = createSingleConstant(import_kolmafia8.Item, import_kolmafia8.toItem);
var $items = createPluralConstant(import_kolmafia8.Item);
var $location = createSingleConstant(import_kolmafia8.Location, import_kolmafia8.toLocation);
var $locations = createPluralConstant(import_kolmafia8.Location);
var $modifier = createSingleConstant(import_kolmafia8.Modifier, import_kolmafia8.toModifier);
var $modifiers = createPluralConstant(import_kolmafia8.Modifier);
var $monster = createSingleConstant(import_kolmafia8.Monster, import_kolmafia8.toMonster);
var $monsters = createPluralConstant(import_kolmafia8.Monster);
var $path = createSingleConstant(import_kolmafia8.Path, import_kolmafia8.toPath);
var $paths = createPluralConstant(import_kolmafia8.Path);
var $phylum = createSingleConstant(import_kolmafia8.Phylum, import_kolmafia8.toPhylum);
var $phyla = createPluralConstant(import_kolmafia8.Phylum);
var $servant = createSingleConstant(import_kolmafia8.Servant, import_kolmafia8.toServant);
var $servants = createPluralConstant(import_kolmafia8.Servant);
var $skill = createSingleConstant(import_kolmafia8.Skill, import_kolmafia8.toSkill);
var $skills = createPluralConstant(import_kolmafia8.Skill);
var $slot = createSingleConstant(import_kolmafia8.Slot, import_kolmafia8.toSlot);
var $slots = createPluralConstant(import_kolmafia8.Slot);
var $stat = createSingleConstant(import_kolmafia8.Stat, import_kolmafia8.toStat);
var $stats = createPluralConstant(import_kolmafia8.Stat);
var $thrall = createSingleConstant(import_kolmafia8.Thrall, import_kolmafia8.toThrall);
var $thralls = createPluralConstant(import_kolmafia8.Thrall);

// node_modules/libram/dist/lib.js
function _createForOfIteratorHelper5(r, t) {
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
function _slicedToArray3(r, e) {
  return _iterableToArrayLimit3(r, e) || _unsupportedIterableToArray6(r, e) || _nonIterableRest3();
}
function _nonIterableRest3() {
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
function have(thing) {
  var quantity = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
  if (thing instanceof import_kolmafia9.Effect) {
    return (0, import_kolmafia9.haveEffect)(thing) >= quantity;
  }
  if (thing instanceof import_kolmafia9.Familiar) {
    return (0, import_kolmafia9.haveFamiliar)(thing);
  }
  if (thing instanceof import_kolmafia9.Item) {
    return (0, import_kolmafia9.availableAmount)(thing) >= quantity;
  }
  if (thing instanceof import_kolmafia9.Servant) {
    return (0, import_kolmafia9.haveServant)(thing);
  }
  if (thing instanceof import_kolmafia9.Skill) {
    return (0, import_kolmafia9.haveSkill)(thing);
  }
  if (thing instanceof import_kolmafia9.Thrall) {
    var thrall = (0, import_kolmafia9.myThrall)();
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
function getTodaysHolidayWanderers() {
  return (0, import_kolmafia9.holiday)().split(" / ").flatMap((holiday2) => holidayWanderers.get(holiday2) ?? []);
}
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
var byStat = makeByXFunction(() => (0, import_kolmafia9.myPrimestat)().toString());
var byClass = makeByXFunction(() => (0, import_kolmafia9.myClass)().toString());
function makeScalerCalcFunction(cache, pattern) {
  return function(monster) {
    var _pattern$exec;
    var current = cache.get(monster);
    if (current !== void 0)
      return (0, import_kolmafia9.monsterEval)(current);
    var result = (((_pattern$exec = pattern.exec(monster.attributes)) === null || _pattern$exec === void 0 ? void 0 : _pattern$exec.slice(1)) ?? []).find((m) => m !== void 0) ?? "0";
    cache.set(monster, result);
    return (0, import_kolmafia9.monsterEval)(result);
  };
}
var scalerRates = /* @__PURE__ */ new Map();
var scalerCaps = /* @__PURE__ */ new Map();
var SCALE_RATE_PATTERN = /Scale: (?:\[([^\]]*)\]|(\d*))/;
var SCALE_CAP_PATTERN = /Cap: (?:\[([^\]]*)\]|(\d*))/;
var getScalingRate = makeScalerCalcFunction(scalerRates, SCALE_RATE_PATTERN);
var getScalingCap = makeScalerCalcFunction(scalerCaps, SCALE_CAP_PATTERN);
var makeBulkFunction = (action) => (items) => {
  (0, import_kolmafia9.batchOpen)();
  var _iterator2 = _createForOfIteratorHelper5(
    items.entries()
  ), _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
      var _step2$value = _slicedToArray3(_step2.value, 2), item = _step2$value[0], quantity = _step2$value[1];
      action(quantity, item);
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return (0, import_kolmafia9.batchClose)();
};
var bulkAutosell = makeBulkFunction(import_kolmafia9.autosell);
var bulkPutCloset = makeBulkFunction(import_kolmafia9.putCloset);
var bulkPutDisplay = makeBulkFunction(import_kolmafia9.putDisplay);
var bulkPutStash = makeBulkFunction(import_kolmafia9.putStash);
var bulkTakeCloset = makeBulkFunction(import_kolmafia9.takeCloset);
var bulkTakeDisplay = makeBulkFunction(import_kolmafia9.takeDisplay);
var bulkTakeShop = makeBulkFunction(import_kolmafia9.takeShop);
var bulkTakeStash = makeBulkFunction(import_kolmafia9.takeStash);
var bulkTakeStorage = makeBulkFunction(import_kolmafia9.takeStorage);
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

// node_modules/libram/dist/overlappingNames.js
var overlappingItemNames = /* @__PURE__ */ new Set(
  [
    "spider web",
    "really sticky spider web",
    "dictionary",
    "NG",
    "Cloaca-Cola",
    "yo-yo",
    "top",
    "ball",
    "kite",
    "yo",
    "red potion",
    "blue potion",
    "bowling ball",
    "adder",
    "red button",
    "tennis ball",
    "pile of sand",
    "mushroom",
    "deluxe mushroom",
    "spoon"
  ]
);
var overlappingSkillNames = /* @__PURE__ */ new Set(
  [
    "Lightning Bolt",
    "Shoot",
    "Thrust-Smack",
    "Headbutt",
    "Toss",
    "Knife in the Dark",
    "Sing",
    "Disarm",
    "Static Shock",
    "LIGHT",
    "BURN",
    "Extract",
    "Meteor Shower",
    "Snipe",
    "Bite",
    "Kick",
    "Punt",
    "Howl",
    "Cleave",
    "Boil",
    "Slice",
    "Rainbow"
  ]
);

// node_modules/libram/dist/combat.js
function _createForOfIteratorHelper6(r, t) {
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
function _callSpread2(a, e, l) {
  return a.apply(e, l);
}
function _toConsumableArray6(r) {
  var a = _iterableToArray6(r);
  return a === r ? _arrayLikeToArray7(r) : a || _unsupportedIterableToArray7(r) || _nonIterableSpread6();
}
function _nonIterableSpread6() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray7(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray7(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray7(r, a) : void 0;
  }
}
function _iterableToArray6(r) {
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
function _defineProperty6(e, r, t) {
  return (r = _toPropertyKey7(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _defineProperties6(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey7(o.key), o);
  }
}
function _createClass6(e, r, t) {
  return r && _defineProperties6(e.prototype, r), t && _defineProperties6(e, t), Object.defineProperty(e, "prototype", { writable: false }), e;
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
function _classCallCheck6(a, o) {
  if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function");
}
function _callSuper(t, o, e) {
  return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
}
function _possibleConstructorReturn(t, e) {
  if (e && ("object" == typeof e || "function" == typeof e)) return e;
  if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
  return _assertThisInitialized(t);
}
function _assertThisInitialized(e) {
  if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function _inherits(t, e) {
  if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, { constructor: { value: t, writable: true, configurable: true } }), Object.defineProperty(t, "prototype", { writable: false }), e && _setPrototypeOf(t, e);
}
function _wrapNativeSuper(t) {
  var r = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
  return _wrapNativeSuper = function _wrapNativeSuper2(t2) {
    if (null === t2 || !_isNativeFunction(t2)) return t2;
    if ("function" != typeof t2) throw new TypeError("Super expression must either be null or a function");
    if (void 0 !== r) {
      if (r.has(t2)) return r.get(t2);
      r.set(t2, Wrapper);
    }
    function Wrapper() {
      return _construct(t2, arguments, _getPrototypeOf(this).constructor);
    }
    return Wrapper.prototype = Object.create(t2.prototype, { constructor: { value: Wrapper, enumerable: false, writable: true, configurable: true } }), _setPrototypeOf(Wrapper, t2);
  }, _wrapNativeSuper(t);
}
function _construct(t, e, r) {
  if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments);
  var o = [null];
  o.push.apply(o, e);
  var p = new (t.bind.apply(t, o))();
  return r && _setPrototypeOf(p, r.prototype), p;
}
function _isNativeReflectConstruct() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch (t2) {
  }
  return (_isNativeReflectConstruct = function _isNativeReflectConstruct2() {
    return !!t;
  })();
}
function _isNativeFunction(t) {
  try {
    return -1 !== Function.toString.call(t).indexOf("[native code]");
  } catch (n) {
    return "function" == typeof t;
  }
}
function _setPrototypeOf(t, e) {
  return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t2, e2) {
    return t2.__proto__ = e2, t2;
  }, _setPrototypeOf(t, e);
}
function _getPrototypeOf(t) {
  return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t2) {
    return t2.__proto__ || Object.getPrototypeOf(t2);
  }, _getPrototypeOf(t);
}
var MACRO_NAME = "Script Autoattack Macro";
function getMacroId() {
  var name = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : MACRO_NAME;
  var query = `//select[@name="macroid"]/option[text()="${name}"]/@value`;
  var macroText = (0, import_kolmafia10.visitUrl)("account_combatmacros.php");
  var macroMatches = (0, import_kolmafia10.xpath)(macroText, query);
  if (macroMatches.length === 0) {
    (0, import_kolmafia10.visitUrl)("account_combatmacros.php?action=new");
    var newMacroText = (0, import_kolmafia10.visitUrl)(`account_combatmacros.php?macroid=0&name=${name}&macrotext=abort&action=save`);
    macroMatches = (0, import_kolmafia10.xpath)(newMacroText, query);
  }
  if (macroMatches.length === 0) {
    if ((0, import_kolmafia10.xpath)(macroText, '//select[@name="macroid"]/option').length >= 100) {
      throw new InvalidMacroError(`Please delete at least one existing macro to make some space for Libram`);
    }
    throw new InvalidMacroError(`Could not find or create macro ${name}`);
  }
  return parseInt(macroMatches[0], 10);
}
function itemOrNameToItem(itemOrName) {
  return typeof itemOrName === "string" ? import_kolmafia10.Item.get(itemOrName) : itemOrName;
}
function itemOrItemsBallsMacroName(itemOrItems) {
  if (Array.isArray(itemOrItems)) {
    return itemOrItems.map(itemOrItemsBallsMacroName).join(", ");
  } else {
    var item = itemOrNameToItem(itemOrItems);
    return !overlappingItemNames.has(item.name) ? item.name : item.id.toFixed(0);
  }
}
function itemOrItemsBallsMacroPredicate(itemOrItems) {
  if (Array.isArray(itemOrItems)) {
    if (itemOrItems[0] === itemOrItems[1])
      return `hastwocombatitems ${itemOrItemsBallsMacroName(itemOrItems[0])}`;
    return itemOrItems.map(itemOrItemsBallsMacroPredicate).join(" && ");
  } else {
    return `hascombatitem ${itemOrItemsBallsMacroName(itemOrItems)}`;
  }
}
function skillOrNameToSkill(skillOrName) {
  if (typeof skillOrName === "string") {
    return import_kolmafia10.Skill.get(skillOrName);
  } else {
    return skillOrName;
  }
}
function skillBallsMacroName(skillOrName) {
  var skill = skillOrNameToSkill(skillOrName);
  return skill.name.match(/^[A-Za-z ]+$/) && !overlappingSkillNames.has(skill.name) ? skill.name : skill.id;
}
function funkslingReduce() {
  for (var _len = arguments.length, items = new Array(_len), _key = 0; _key < _len; _key++) {
    items[_key] = arguments[_key];
  }
  return items.reduce((acc, item, i, arr) => i % 2 === 0 ? acc.concat(i + 1 < arr.length ? [[item, arr[i + 1]]] : [item]) : acc, []);
}
var InvalidMacroError = /* @__PURE__ */ (function(_Error) {
  function InvalidMacroError2() {
    _classCallCheck6(this, InvalidMacroError2);
    return _callSuper(this, InvalidMacroError2, arguments);
  }
  _inherits(InvalidMacroError2, _Error);
  return _createClass6(InvalidMacroError2);
})(/* @__PURE__ */ _wrapNativeSuper(Error));
var Macro = /* @__PURE__ */ (function() {
  function Macro2() {
    _classCallCheck6(this, Macro2);
    _defineProperty6(
      this,
      "components",
      []
    );
    _defineProperty6(
      this,
      "name",
      MACRO_NAME
    );
  }
  return _createClass6(Macro2, [{
    key: "toString",
    value: (
      /**
       * Convert macro to string.
       *
       * @returns BALLS macro
       */
      function toString() {
        return (this.components.join(";") + ";").replace(/;;+/g, ";");
      }
    )
    /**
     * Gives your macro a new name to be used when saving an autoattack.
     *
     * @param name The name to be used when saving as an autoattack.
     * @returns The macro in question
     */
  }, {
    key: "rename",
    value: function rename(name) {
      this.name = name;
      return this;
    }
    /**
     * Creates a new Macro with a name other than the default name.
     *
     * @param name The name to assign this macro.
     * @returns A new Macro with the assigned name.
     */
  }, {
    key: "save",
    value: (
      /**
       * Save a macro to a Mafia property for use in a consult script.
       */
      function save() {
        _set(Macro2.SAVED_MACRO_PROPERTY, this.toString());
      }
    )
    /**
     * Load a saved macro from the Mafia property.
     *
     * @returns Loaded macro text
     */
  }, {
    key: "step",
    value: (
      /**
       * Statefully add one or several steps to a macro.
       *
       * @param nextSteps The steps to add to the macro.
       * @returns {Macro} This object itself.
       */
      function step() {
        var _ref, _this$components;
        for (var _len2 = arguments.length, nextSteps = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
          nextSteps[_key2] = arguments[_key2];
        }
        var nextStepsStrings = _callSpread2((_ref = []).concat, _ref, _toConsumableArray6(nextSteps.map((x) => x instanceof Macro2 ? x.components : [x])));
        _callSpread2((_this$components = this.components).push, _this$components, _toConsumableArray6(nextStepsStrings.filter(Boolean)));
        return this;
      }
    )
    /**
     * Statefully add one or several steps to a macro.
     *
     * @param nextSteps The steps to add to the macro.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "submit",
    value: (
      /**
       * Submit the built macro to KoL. Only works inside combat.
       *
       * @returns Contents of the fight page after macro submission
       */
      function submit() {
        var final = this.toString();
        return (0, import_kolmafia10.visitUrl)(`fight.php?action=macro&macrotext=${(0, import_kolmafia10.urlEncode)(final)}`, true, true);
      }
    )
    /**
     * Set this macro as a KoL native autoattack.
     */
  }, {
    key: "setAutoAttack",
    value: function setAutoAttack2() {
      var id = Macro2.cachedMacroIds.get(this.name);
      if (id === void 0) {
        id = getMacroId(this.name);
        Macro2.cachedMacroIds.set(this.name, id);
      }
      if ((0, import_kolmafia10.getAutoAttack)() === 99e6 + id && this.toString() === Macro2.cachedAutoAttacks.get(this.name)) {
        return;
      }
      (0, import_kolmafia10.visitUrl)(`account_combatmacros.php?macroid=${id}&name=${(0, import_kolmafia10.urlEncode)(this.name)}&macrotext=${(0, import_kolmafia10.urlEncode)(this.toString())}&action=save`, true, true);
      (0, import_kolmafia10.visitUrl)(`account.php?am=1&action=autoattack&value=${99e6 + id}&ajax=1`);
      Macro2.cachedAutoAttacks.set(this.name, this.toString());
    }
    /**
     * Renames the macro, then sets it as an autoattack.
     *
     * @param name The name to save the macro under as an autoattack.
     */
  }, {
    key: "setAutoAttackAs",
    value: function setAutoAttackAs(name) {
      this.name = name;
      this.setAutoAttack();
    }
    /**
     * Clear all cached autoattacks, and delete all stored macros server-side.
     */
  }, {
    key: "abort",
    value: (
      /**
       * Add an "abort" step to this macro.
       *
       * @returns {Macro} This object itself.
       */
      function abort4() {
        return this.step("abort");
      }
    )
    /**
     * Create a new macro with an "abort" step.
     *
     * @returns {Macro} This object itself.
     */
  }, {
    key: "abortWithWarning",
    value: (
      /**
       * Adds an "abort" step to this macro, with a warning message to print
       *
       * @param warning The warning message to print
       * @returns  {Macro} This object itself.
       */
      function abortWithWarning(warning) {
        return this.step(`abort "${warning}"`);
      }
    )
    /**
     * Create a new macro with an "abort" step to this macro, with a warning message to print
     *
     * @param warning The warning message to print
     * @returns {Macro} This object itself.
     */
  }, {
    key: "strict",
    value: (
      /**
       * Add a "strict" step to this macro.
       *
       * @returns {Macro} This object itself.
       */
      function strict() {
        return this.step("strict");
      }
    )
    /**
     * Add a "strict" step to this macro.
     *
     * @returns {Macro} This object itself.
     */
  }, {
    key: "lenient",
    value: (
      /**
       * Add a "lenient" step to this macro.
       *
       * @returns {Macro} This object itself.
       */
      function lenient() {
        return this.step("lenient");
      }
    )
    /**
     * Add a "lenient" step to this macro.
     *
     * @returns {Macro} This object itself.
     */
  }, {
    key: "scrollWhenDone",
    value: (
      /**
       * Add a "scrollwhendone" step to this macro.
       *
       * @returns {Macro} This object itself.
       */
      function scrollWhenDone() {
        return this.step("scrollwhendone");
      }
    )
    /**
     * Add a "scrollwhendone" step to this macro.
     *
     * @returns {Macro} This object itself.
     */
  }, {
    key: "icon",
    value: (
      /**
       * Add an "icon [image]" step to this macro.
       *
       * @param item The item to use for the image.
       * @returns {Macro} This object itself.
       */
      function icon(item) {
        return this.step(`icon ${item.image.replace(/\.[^.]+$/, "")}`);
      }
    )
    /**
     * Add an "icon [image]" step to this macro.
     *
     * @param item The item to use for the image.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "runaway",
    value: (
      /**
       * Add a "runaway" step to this macro.
       *
       * @returns {Macro} This object itself.
       */
      function runaway() {
        return this.step("runaway");
      }
    )
    /**
     * Create a new macro with an "runaway" step.
     *
     * @returns {Macro} This object itself.
     */
  }, {
    key: "if_",
    value: (
      /**
       * Add an "if" statement to this macro.
       *
       * @param condition The BALLS condition for the if statement.
       * @param ifTrue Continuation if the condition is true.
       * @param ifFalse Optional else-branch for the macro.
       * @returns {Macro} This object itself.
       */
      function if_(condition, ifTrue, ifFalse) {
        this.step(`if ${Macro2.makeBALLSPredicate(condition)}`).step(ifTrue);
        if (ifFalse) {
          this.step("else").step(ifFalse);
        }
        return this.step("endif");
      }
    )
    /**
     * Create a new macro with an "if" statement.
     *
     * @param condition The BALLS condition for the if statement.
     * @param ifTrue Continuation if the condition is true.
     * @param ifFalse Optional else-branch for the macro.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "ifNot",
    value: (
      /**
       * Add an "if" statement to this macro, inverting the condition.
       *
       * @param condition The BALLS condition for the if statement.
       * @param ifTrue Continuation if the negated condition is true.
       * @param ifFalse Optional else-branch for the macro.
       * @returns {Macro} This object itself.
       */
      function ifNot(condition, ifTrue, ifFalse) {
        return this.if_(`!${Macro2.makeBALLSPredicate(condition)}`, ifTrue, ifFalse);
      }
    )
    /**
     * Create a new macro with an "if" statement, inverting the condition.
     *
     * @param condition The BALLS condition for the if statement.
     * @param ifTrue Continuation if the negated condition is true.
     * @param ifFalse Optional else-branch for the macro.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "while_",
    value: (
      /**
       * Add a "while" statement to this macro.
       *
       * @param condition The BALLS condition for the while statement.
       * @param contents Loop to repeat while the condition is true.
       * @returns {Macro} This object itself.
       */
      function while_(condition, contents) {
        return this.step(`while ${Macro2.makeBALLSPredicate(condition)}`).step(contents).step("endwhile");
      }
    )
    /**
     * Create a new macro with a "while" statement.
     *
     * @param condition The BALLS condition for the while statement.
     * @param contents Loop to repeat while the condition is true.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "externalIf",
    value: (
      /**
       * Conditionally add a step to a macro based on a condition evaluated at the time of building the macro.
       *
       * @param condition The JS condition.
       * @param ifTrue Continuation to add if the condition is true.
       * @param ifFalse Optional input to turn this into an if...else statement.
       * @returns {Macro} This object itself.
       */
      function externalIf(condition, ifTrue, ifFalse) {
        if (condition)
          return this.step(ifTrue);
        else if (ifFalse)
          return this.step(ifFalse);
        else
          return this;
      }
    )
    /**
     * Create a new macro with a condition evaluated at the time of building the macro.
     *
     * @param condition The JS condition.
     * @param ifTrue Continuation to add if the condition is true.
     * @param ifFalse Optional input to turn this into an if...else statement.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "repeat",
    value: (
      /**
       * Add a repeat step to the macro.
       *
       * @param condition The BALLS condition for the repeat statement, optional.
       * @returns {Macro} This object itself.
       */
      function repeat(condition) {
        return condition === void 0 ? this.step("repeat") : this.step(`repeat ${Macro2.makeBALLSPredicate(condition)}`);
      }
    )
    /**
     * Add one or more skill cast steps to the macro.
     *
     * @param skills Skills to cast.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "skill",
    value: function skill() {
      for (var _len3 = arguments.length, skills = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
        skills[_key3] = arguments[_key3];
      }
      return _callSpread2(this.step, this, _toConsumableArray6(skills.map((skill2) => {
        return `skill ${skillBallsMacroName(skill2)}`;
      })));
    }
    /**
     * Create a new macro with one or more skill cast steps.
     *
     * @param skills Skills to cast.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "trySkill",
    value: (
      /**
       * Add one or more skill cast steps to the macro, where each step checks if you have the skill first.
       *
       * @param skills Skills to try casting.
       * @returns {Macro} This object itself.
       */
      function trySkill() {
        for (var _len4 = arguments.length, skills = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
          skills[_key4] = arguments[_key4];
        }
        return _callSpread2(this.step, this, _toConsumableArray6(skills.map((skillOrName) => skillOrNameToSkill(skillOrName)).map((skill) => {
          return Macro2.if_(Macro2.makeBALLSPredicate(skill), Macro2.skill(skill));
        })));
      }
    )
    /**
     * Create a new macro with one or more skill cast steps, where each step checks if you have the skill first.
     *
     * @param skills Skills to try casting.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "trySkillRepeat",
    value: (
      /**
       * Add one or more skill-cast-and-repeat steps to the macro, where each step checks if you have the skill first.
       *
       * @param skills Skills to try repeatedly casting.
       * @returns {Macro} This object itself.
       */
      function trySkillRepeat() {
        for (var _len5 = arguments.length, skills = new Array(_len5), _key5 = 0; _key5 < _len5; _key5++) {
          skills[_key5] = arguments[_key5];
        }
        return _callSpread2(this.step, this, _toConsumableArray6(skills.map((skillOrName) => skillOrNameToSkill(skillOrName)).map((skill) => {
          return Macro2.if_(Macro2.makeBALLSPredicate(skill), Macro2.skill(skill).repeat(skill));
        })));
      }
    )
    /**
     * Create a new macro with one or more skill-cast-and-repeat steps, where each step checks if you have the skill first.
     *
     * @param skills Skills to try repeatedly casting.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "item",
    value: (
      /**
       * Add one or more item steps to the macro.
       *
       * @param items Items to use. Pass a tuple [item1, item2] to funksling.
       * @returns {Macro} This object itself.
       */
      function item() {
        for (var _len6 = arguments.length, items = new Array(_len6), _key6 = 0; _key6 < _len6; _key6++) {
          items[_key6] = arguments[_key6];
        }
        return _callSpread2(this.step, this, _toConsumableArray6(items.map((itemOrItems) => {
          return `use ${itemOrItemsBallsMacroName(itemOrItems)}`;
        })));
      }
    )
    /**
     * Create a new macro with one or more item steps.
     *
     * @param items Items to use. Pass a tuple [item1, item2] to funksling.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "itemQueue",
    value: (
      /**
       * Create a new macro with one or more item queue steps.
       * Items will be funkslinged if available.
       *
       * @param items Items to use.
       * @param condition The BALLS condition for the usequeue statement, optional.
       * @param single Whether we should refrain from funkslinging: `true` if you want to avoid funkslinging, defaults to `false`.
       * @returns {Macro} This object itself.
       */
      function itemQueue(items, condition) {
        var single = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        if (items.length === 0)
          return this;
        return this.step(`${single ? "usesinglequeue" : "usequeue"} ${condition ? `until ${Macro2.makeBALLSPredicate(condition)} :: ` : ""}${items.slice(0, 20).map(itemOrItemsBallsMacroName).join(", ")}`).itemQueue(items.slice(20), condition);
      }
    )
    /**
     * Create a new macro with one or more item queue steps.
     * Items will be funkslinged if available.
     *
     * @param items Items to use.
     * @param condition The BALLS condition for the usequeue statement, optional.
     * @param single Whether we should refrain from funkslinging: `true` if you want to avoid funkslinging, defaults to `false`.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "tryItem",
    value: (
      /**
       * Add one or more item steps to the macro, where each step checks to see if you have the item first.
       *
       * @param items Items to try using. Pass a tuple [item1, item2] to funksling.
       * @returns {Macro} This object itself.
       */
      function tryItem() {
        for (var _len7 = arguments.length, items = new Array(_len7), _key7 = 0; _key7 < _len7; _key7++) {
          items[_key7] = arguments[_key7];
        }
        return _callSpread2(this.step, this, _toConsumableArray6(items.map((item) => {
          return Macro2.if_(itemOrItemsBallsMacroPredicate(item), Macro2.item(item));
        })));
      }
    )
    /**
     * Create a new macro with one or more item steps, where each step checks to see if you have the item first.
     *
     * @param items Items to try using. Pass a tuple [item1, item2] to funksling.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "funkslingItem",
    value: (
      /**
       * Add one or more item steps to the macro, and automatically attempting to funksling as many of the items as possible.
       * This function does not check if you can funksling or not.
       *
       * @param items Items to use.
       * @returns {Macro} This object itself.
       */
      function funkslingItem() {
        return _callSpread2(this.item, this, _toConsumableArray6(funkslingReduce.apply(void 0, arguments)));
      }
    )
    /**
     * Create a new macro with one or more item steps, and automatically attempting to funksling as many of the items as possible.
     * This function does not check if you can funksling or not.
     *
     * @param items Items to use.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "tryFunkslingItem",
    value: (
      /**
       * Add one or more item steps to the macro, where each step checks to see if you have the item first,
       * and automatically attempting to funksling as many of the items as possible.
       * This function does not check if you can funksling or not.
       *
       * @param items Items to use.
       * @returns {Macro} This object itself.
       */
      function tryFunkslingItem() {
        return _callSpread2(this.tryItem, this, _toConsumableArray6(funkslingReduce.apply(void 0, arguments)));
      }
    )
    /**
     * Create a new macro with one or more item steps, where each step checks to see if you have the item first,
     * and automatically attempting to funksling as many of the items as possible.
     * This function does not check if you can funksling or not.
     *
     * @param items Items to use.
     * @returns {Macro} This object itself.
     */
  }, {
    key: "attack",
    value: (
      /**
       * Add an attack step to the macro.
       *
       * @returns {Macro} This object itself.
       */
      function attack() {
        return this.step("attack");
      }
    )
    /**
     * Create a new macro with an attack step.
     *
     * @returns {Macro} This object itself.
     */
  }, {
    key: "jiggle",
    value: (
      /**
       * Add a "jiggle" step to the macro.
       *
       * @returns {Macro} This object itself.
       */
      function jiggle() {
        return this.step("jiggle");
      }
    )
    /**
     * Create a new macro with a jiggle step.
     *
     * @returns {Macro} This object itself.
     */
  }, {
    key: "ifHolidayWanderer",
    value: (
      /**
       * Create an if_ statement based on what holiday of loathing it currently is. On non-holidays, returns the original macro, unmutated.
       *
       * @param macro The macro to place in the if_ statement
       * @returns This macro with supplied macro wapped in if statement matching holiday wanderers
       */
      function ifHolidayWanderer(macro) {
        var todaysWanderers = getTodaysHolidayWanderers();
        if (todaysWanderers.length === 0)
          return this;
        return this.if_(todaysWanderers.map((monster) => `monsterid ${monster.id}`).join(" || "), macro);
      }
    )
    /**
     * Create a new macro starting with an ifHolidayWanderer step.
     *
     * @param macro The macro to place inside the if_ statement
     * @returns New macro with supplied macro wrapped in if statement matching holiday wanderers
     */
  }, {
    key: "ifNotHolidayWanderer",
    value: (
      /**
       * Create an if_ statement based on what holiday of loathing it currently is. On non-holidays, returns the original macro, with the input macro appended.
       *
       * @param macro The macro to place in the if_ statement.
       * @returns This macro with supplied macro wrapped in if statement matching monsters that are not holiday wanderers
       */
      function ifNotHolidayWanderer(macro) {
        var todaysWanderers = getTodaysHolidayWanderers();
        if (todaysWanderers.length === 0)
          return this.step(macro);
        return this.if_(todaysWanderers.map((monster) => `!monsterid ${monster.id}`).join(" && "), macro);
      }
    )
    /**
     * Create a new macro starting with an ifNotHolidayWanderer step.
     *
     * @param macro The macro to place inside the if_ statement
     * @returns New macro with supplied macro wrapped in if statement matching monsters that are not holiday wanderers
     */
  }, {
    key: "beginif",
    value: (
      /**
       * Create a longer if...elif block, starting with this if statement.
       * @param condition The BALLS condition for the if statement.
       * @param ifTrue Continuation if the condition is true.
       * @returns A MacroIfBlock that holds this macro on it, and will return to this macro upon calling either .else() or .endif()
       */
      function beginif(condition, ifTrue) {
        return new MacroIfBlock(this, condition, ifTrue);
      }
    )
    /**
     * Create a Macro that begins with longer if...elif block, starting with this if statement.
     * @param condition The BALLS condition for the if statement.
     * @param ifTrue Continuation if the condition is true.
     * @returns A MacroIfBlock that holds this macro on it, and will return to this macro upon calling either .else() or .endif()
     */
  }], [{ key: "rename", value: function rename(name) {
    return new this().rename(name);
  } }, {
    key: "load",
    value: function load() {
      var _this;
      return _callSpread2((_this = new this()).step, _this, _toConsumableArray6(get(Macro2.SAVED_MACRO_PROPERTY).split(";")));
    }
    /**
    * Clear the saved macro in the Mafia property.
    */
  }, { key: "clearSaved", value: function clearSaved() {
    (0, import_kolmafia10.removeProperty)(Macro2.SAVED_MACRO_PROPERTY);
  } }, { key: "step", value: function step() {
    var _this2;
    return (_this2 = new this()).step.apply(_this2, arguments);
  } }, { key: "clearAutoAttackMacros", value: function clearAutoAttackMacros() {
    var _iterator = _createForOfIteratorHelper6(Macro2.cachedAutoAttacks.keys()), _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done; ) {
        var name = _step.value;
        var id = Macro2.cachedMacroIds.get(name) ?? getMacroId(name);
        (0, import_kolmafia10.visitUrl)(`account_combatmacros.php?macroid=${id}&action=edit&what=Delete&confirm=1`);
        Macro2.cachedAutoAttacks.delete(name);
        Macro2.cachedMacroIds.delete(name);
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  } }, { key: "abort", value: function abort4() {
    return new this().abort();
  } }, { key: "abortWithWarning", value: function abortWithWarning(warning) {
    return new this().abortWithWarning(warning);
  } }, { key: "strict", value: function strict() {
    return new this().strict();
  } }, { key: "lenient", value: function lenient() {
    return new this().lenient();
  } }, { key: "scrollWhenDone", value: function scrollWhenDone() {
    return new this().scrollWhenDone();
  } }, { key: "icon", value: function icon(item) {
    return new this().icon(item);
  } }, {
    key: "runaway",
    value: function runaway() {
      return new this().runaway();
    }
    /**
    *
    * @param condition The BALLS condition or a type to make a condition for (Monster, Item, Skill, etc.)
    * @returns {string} The BALLS condition string
    */
  }, { key: "makeBALLSPredicate", value: function makeBALLSPredicate(condition) {
    if (condition instanceof import_kolmafia10.Monster) {
      return `monsterid ${condition.id}`;
    } else if (condition instanceof Array) {
      if (condition[0] instanceof import_kolmafia10.Item) return itemOrItemsBallsMacroPredicate(condition);
      return `(${condition.map((entry) => Macro2.makeBALLSPredicate(entry)).join(" || ")})`;
    } else if (condition instanceof import_kolmafia10.Effect) {
      return `haseffect ${condition.id}`;
    } else if (condition instanceof import_kolmafia10.Skill) {
      return condition.combat ? `hasskill ${skillBallsMacroName(condition)}` : `knowsskill ${condition.id}`;
    } else if (condition instanceof import_kolmafia10.Item) {
      if (!condition.combat) {
        throw new InvalidMacroError(`Item ${condition} cannot be made a valid BALLS predicate (it is not combat-usable)`);
      }
      return `hascombatitem ${itemOrItemsBallsMacroName(condition)}`;
    } else if (condition instanceof import_kolmafia10.Location) {
      var snarfblat = condition.id;
      if (snarfblat < 1) {
        throw new InvalidMacroError(`Location ${condition} cannot be made a valid BALLS predicate (it has no location id)`);
      }
      return `snarfblat ${snarfblat}`;
    } else if (condition instanceof import_kolmafia10.Class) {
      if (condition.id > 6) {
        throw new InvalidMacroError(`Class ${condition} cannot be made a valid BALLS predicate (it is not a standard class)`);
      }
      return condition.toString().replaceAll(" ", "").toLowerCase();
    } else if (condition instanceof import_kolmafia10.Stat) {
      return `${condition.toString().toLowerCase()}class`;
    } else if (condition instanceof import_kolmafia10.Phylum) {
      return `monsterphylum ${condition}`;
    } else if (condition instanceof import_kolmafia10.Element) {
      return `monsterelement ${condition}`;
    } else if (["indoor", "outdoor", "underground", "underwater", "none"].includes(condition)) {
      return `environment ${condition}`;
    }
    return condition;
  } }, { key: "if_", value: function if_(condition, ifTrue, ifFalse) {
    return new this().if_(condition, ifTrue, ifFalse);
  } }, { key: "ifNot", value: function ifNot(condition, ifTrue, ifFalse) {
    return new this().ifNot(condition, ifTrue, ifFalse);
  } }, { key: "while_", value: function while_(condition, contents) {
    return new this().while_(condition, contents);
  } }, { key: "externalIf", value: function externalIf(condition, ifTrue, ifFalse) {
    return new this().externalIf(condition, ifTrue, ifFalse);
  } }, { key: "skill", value: function skill() {
    var _this3;
    return (_this3 = new this()).skill.apply(_this3, arguments);
  } }, { key: "trySkill", value: function trySkill() {
    var _this4;
    return (_this4 = new this()).trySkill.apply(_this4, arguments);
  } }, { key: "trySkillRepeat", value: function trySkillRepeat() {
    var _this5;
    return (_this5 = new this()).trySkillRepeat.apply(_this5, arguments);
  } }, { key: "item", value: function item() {
    var _this6;
    return (_this6 = new this()).item.apply(_this6, arguments);
  } }, { key: "itemQueue", value: function itemQueue(items, condition) {
    var single = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
    return new this().itemQueue(items, condition, single);
  } }, { key: "tryItem", value: function tryItem() {
    var _this7;
    return (_this7 = new this()).tryItem.apply(_this7, arguments);
  } }, { key: "funkslingItem", value: function funkslingItem() {
    var _this8;
    return (_this8 = new this()).funkslingItem.apply(_this8, arguments);
  } }, { key: "tryFunkslingItem", value: function tryFunkslingItem() {
    var _this9;
    return (_this9 = new this()).tryFunkslingItem.apply(_this9, arguments);
  } }, { key: "attack", value: function attack() {
    return new this().attack();
  } }, { key: "jiggle", value: function jiggle() {
    return new this().jiggle();
  } }, { key: "ifHolidayWanderer", value: function ifHolidayWanderer(macro) {
    return new this().ifHolidayWanderer(macro);
  } }, { key: "ifNotHolidayWanderer", value: function ifNotHolidayWanderer(macro) {
    return new this().ifNotHolidayWanderer(macro);
  } }, { key: "beginif", value: function beginif(condition, ifTrue) {
    return new this().beginif(condition, ifTrue);
  } }]);
})();
_defineProperty6(Macro, "SAVED_MACRO_PROPERTY", "libram_savedMacro");
_defineProperty6(Macro, "cachedMacroIds", /* @__PURE__ */ new Map());
_defineProperty6(Macro, "cachedAutoAttacks", /* @__PURE__ */ new Map());
var MacroIfBlock = /* @__PURE__ */ (function() {
  function MacroIfBlock2(macro, condition, ifTrue) {
    _classCallCheck6(this, MacroIfBlock2);
    _defineProperty6(this, "root", void 0);
    _defineProperty6(this, "components", []);
    _defineProperty6(this, "baseClass", void 0);
    this.root = macro;
    this.baseClass = this.root.constructor;
    this.append(this.baseClass.if_(condition, ifTrue));
    this.components.pop();
  }
  return _createClass6(MacroIfBlock2, [{
    key: "append",
    value: function append() {
      var _this$components2;
      for (var _len13 = arguments.length, components = new Array(_len13), _key13 = 0; _key13 < _len13; _key13++) {
        components[_key13] = arguments[_key13];
      }
      _callSpread2((_this$components2 = this.components).push, _this$components2, _toConsumableArray6(components.flatMap((component) => component instanceof Macro ? component.components : component)));
      return this;
    }
    /**
     * Append an elif statement to this if block.
     * @param condition The condition for the elif statement.
     * @param macro The macro within the elif statement.
     * @returns This same MacroIfBlock; call endif() or else() to return to your macro.
     */
  }, {
    key: "elseIf",
    value: function elseIf(condition, macro) {
      return this.append(`elif ${this.baseClass.makeBALLSPredicate(condition)}`, macro);
    }
    /**
     * End the elif block, and return to your initial macro.
     * @returns The macro that started this elif block, with all steps appended and the `if` statement closed.
     */
  }, {
    key: "endif",
    value: function endif() {
      var _this$root;
      return _callSpread2((_this$root = this.root).step, _this$root, _toConsumableArray6(this.components)).step("endif");
    }
    /**
     * End your elif block with a final `else`, and return to your initial macro.
     * @param macro The macro to pass into the `else` block.
     * @returns The macro that started this elif block, with all steps appended and the `if` statement closed.
     */
  }, { key: "else", value: function _else(macro) {
    return this.append("else", macro).endif();
  } }]);
})();

// node_modules/libram/dist/maximize.js
var import_kolmafia11 = require("kolmafia");
function _slicedToArray4(r, e) {
  return _iterableToArrayLimit4(r, e) || _unsupportedIterableToArray8(r, e) || _nonIterableRest4();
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
function _defineProperties7(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey8(o.key), o);
  }
}
function _createClass7(e, r, t) {
  return r && _defineProperties7(e.prototype, r), t && _defineProperties7(e, t), Object.defineProperty(e, "prototype", { writable: false }), e;
}
function _classCallCheck7(a, o) {
  if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function");
}
function _createForOfIteratorHelper7(r, t) {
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
      _defineProperty7(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys4(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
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
function _toConsumableArray7(r) {
  var a = _iterableToArray7(r);
  return a === r ? _arrayLikeToArray8(r) : a || _unsupportedIterableToArray8(r) || _nonIterableSpread7();
}
function _nonIterableSpread7() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray8(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray8(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray8(r, a) : void 0;
  }
}
function _iterableToArray7(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done; ) o.push(t.value);
    return o;
  }
}
function _arrayLikeToArray8(r, a) {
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
    forceEquip: [].concat(_toConsumableArray7(defaultOptions.forceEquip), _toConsumableArray7(addendums.forceEquip ?? [])),
    preventEquip: [].concat(_toConsumableArray7(
      defaultOptions.preventEquip
    ), _toConsumableArray7(
      addendums.preventEquip ?? []
    )).filter((item) => {
      var _addendums$forceEquip;
      return !defaultOptions.forceEquip.includes(item) && !((_addendums$forceEquip = addendums.forceEquip) !== null && _addendums$forceEquip !== void 0 && _addendums$forceEquip.includes(item));
    }),
    bonusEquip: new Map(
      [].concat(_toConsumableArray7(
        defaultOptions.bonusEquip
      ), _toConsumableArray7(
        addendums.bonusEquip ?? []
      ))
    ),
    onlySlot: addendums.onlySlot ?? defaultOptions.onlySlot,
    preventSlot: [].concat(_toConsumableArray7(
      defaultOptions.preventSlot
    ), _toConsumableArray7(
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
var CacheEntry = /* @__PURE__ */ _createClass7(
  function CacheEntry2(equipment, rider, familiar, canEquipItemCount2, modes) {
    _classCallCheck7(this, CacheEntry2);
    _defineProperty7(this, "equipment", void 0);
    _defineProperty7(this, "rider", void 0);
    _defineProperty7(this, "familiar", void 0);
    _defineProperty7(this, "canEquipItemCount", void 0);
    _defineProperty7(this, "modes", void 0);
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
    _classCallCheck7(this, OutfitLRUCache2);
    _classPrivateFieldInitSpec(this, _outfitSlots, []);
    _classPrivateFieldInitSpec(this, _useHistory, []);
    _classPrivateFieldInitSpec(this, _maxSize, void 0);
    _classPrivateFieldSet(_maxSize, this, maxSize);
  }
  return _createClass7(OutfitLRUCache2, [{ key: "checkConsistent", value: function checkConsistent() {
    if (_classPrivateFieldGet(_useHistory, this).length !== _classPrivateFieldGet(_outfitSlots, this).length || !_toConsumableArray7(_classPrivateFieldGet(_useHistory, this)).sort().every((value, index) => value === index)) {
      throw new Error("Outfit cache consistency failed.");
    }
  } }, { key: "promote", value: function promote(index) {
    _classPrivateFieldSet(_useHistory, this, [index].concat(_toConsumableArray7(_classPrivateFieldGet(_useHistory, this).filter((i) => i !== index))));
    this.checkConsistent();
  } }, { key: "get", value: function get2(key2) {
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
_defineProperty7(OutfitLRUCache, "OUTFIT_PREFIX", "Script Outfit");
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
        var _step3$value = _slicedToArray4(_step3.value, 2), slot = _step3$value[0], item = _step3$value[1];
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
        var _ref3 = _slicedToArray4(_ref2, 2), item = _ref3[1];
        return item !== null;
      });
      var desiredSet = desiredSlots.map((_ref4) => {
        var _ref5 = _slicedToArray4(_ref4, 2), item = _ref5[1];
        return item;
      });
      var equippedSet = desiredSlots.map((_ref6) => {
        var _ref7 = _slicedToArray4(_ref6, 1), slot = _ref7[0];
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
  var objective = _toConsumableArray7(
    new Set(
      [].concat(_toConsumableArray7(
        objectives.sort()
      ), _toConsumableArray7(
        forceEquip.map((item) => `"equip ${toMaximizerName(item)}"`).sort()
      ), _toConsumableArray7(
        preventEquip.map((item) => `-"equip ${toMaximizerName(item)}"`).sort()
      ), _toConsumableArray7(
        onlySlot.map((slot) => `${slot}`).sort()
      ), _toConsumableArray7(
        preventSlot.map((slot) => `-${slot}`).sort()
      ), _toConsumableArray7(
        Array.from(bonusEquip.entries()).filter((_ref8) => {
          var _ref9 = _slicedToArray4(_ref8, 2), bonus = _ref9[1];
          return bonus !== 0;
        }).map((_ref0) => {
          var _ref1 = _slicedToArray4(_ref0, 2), item = _ref1[0], bonus = _ref1[1];
          return `${Math.round(bonus * 100) / 100} "bonus ${toMaximizerName(item)}"`;
        }).sort()
      ))
    )
  ).join(", ");
  var untouchedSlots = cachedSlots.filter((slot) => preventSlot.includes(slot) || onlySlot.length > 0 && !onlySlot.includes(slot));
  var cacheKey = [
    objective
  ].concat(_toConsumableArray7(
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

// src/actions/zones.ts
var import_kolmafia12 = require("kolmafia");
function _createForOfIteratorHelper8(r, t) {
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
var DUMP_FILE = "crimbo26_poi_dump.tsv";
function printZones(labyrinth, search) {
  var rooms = labyrinth.findZones(search);
  if (rooms.length === 0) {
    (0, import_kolmafia12.printHtml)(`<font color="red">Couldn't find any zones for ${search}</font>`);
    return;
  }
  var _iterator = _createForOfIteratorHelper8(
    rooms
  ), _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      var room = _step.value;
      var line = `<font color="blue">${room.zoneName}</font> at <font color="green">${room.pos}</font>`;
      if (labyrinth.isLocked(room)) {
        line += ` <font color="red">(locked)</font>`;
      }
      (0, import_kolmafia12.printHtml)(line);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
}
function dumpRooms(labyrinth) {
  var lines = [
    "# gateTower: id of the guard tower blocking this room",
    "# locked: a guard tower is still blocking it",
    "# used: you already did this POI",
    "id	x	y	element	exits	zone	poiType	poiName	gateTower	locked	used	image"
  ];
  var _iterator2 = _createForOfIteratorHelper8(
    labyrinth.sortedRooms()
  ), _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
      var room = _step2.value;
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
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  (0, import_kolmafia12.bufferToFile)(`${lines.join("\n")}
`, DUMP_FILE);
  (0, import_kolmafia12.print)(`Dumped ${labyrinth.rooms.size} rooms to ${DUMP_FILE}`, "blue");
}

// src/actions/farm.ts
function farmZone(labyrinth, search) {
  var tower = labyrinth.sortedRooms().find(
    (room2) => room2.poiType === GUARD_TOWER && (room2.pos === search || labyrinth.poiName(room2).toLowerCase().includes(search.toLowerCase()))
  );
  var rooms = tower ? [tower] : labyrinth.findZones(search).filter((room2) => !labyrinth.isLocked(room2));
  if (rooms.length !== 1) {
    (0, import_kolmafia13.printHtml)(
      `<font color="red">Found ${rooms.length} unlocked zones for ${search}, need exactly one to farm</font>`
    );
    printZones(labyrinth, search);
    return;
  }
  var room = rooms[0];
  (0, import_kolmafia13.printHtml)(
    `Farming <font color="blue">${tower ? labyrinth.poiName(room) : room.zoneName}</font> at <font color="green">${room.pos}</font>`
  );
  (0, import_kolmafia13.setProperty)("_lastCombatLost", "false");
  while (true) {
    if ((0, import_kolmafia13.getProperty)("_lastCombatLost") === "true") {
      (0, import_kolmafia13.print)("Lost last combat", "red");
      return;
    } else if ((0, import_kolmafia13.myAdventures)() === 0) {
      (0, import_kolmafia13.print)("Out of advs", "red");
      return;
    } else if (reachedTurnLimit()) {
      (0, import_kolmafia13.print)(`Reached turn limit of ${args.turns}`, "red");
      return;
    } else if ((0, import_kolmafia13.myMp)() <= 100) {
      (0, import_kolmafia13.print)("Out of MP", "red");
      return;
    }
    if ((0, import_kolmafia13.myHp)() < (0, import_kolmafia13.myMaxhp)()) {
      (0, import_kolmafia13.useSkill)(
        $skill`Cannelloni Cocoon`,
        Math.ceil(((0, import_kolmafia13.myMaxhp)() - (0, import_kolmafia13.myHp)()) / 1e3)
      );
    }
    burnExcessMp(true);
    if (tower) {
      (0, import_kolmafia13.visitUrl)(`crimbo26.php?action=poi&pos=${room.pos}`, false);
      if (!(0, import_kolmafia13.handlingChoice)()) {
        (0, import_kolmafia13.print)(
          `The tower has stopped giving a choice, seems like you're done here.`,
          "red"
        );
        return;
      }
      (0, import_kolmafia13.runChoice)(1);
      (0, import_kolmafia13.visitUrl)("main.php");
    } else {
      (0, import_kolmafia13.visitUrl)(`crimbo26.php?action=adventure&pos=${room.pos}`, false);
    }
    if ((0, import_kolmafia13.currentRound)() === 0) {
      (0, import_kolmafia13.abort)("Adventured but didn't get a fight!");
    }
    Macro.skill($skill`Saucegeyser`).repeat().submit();
  }
}

// src/actions/poi.ts
var import_kolmafia20 = require("kolmafia");

// src/actions/demons.ts
var import_kolmafia14 = require("kolmafia");
function shouldFeedDemon(page, room) {
  var cap = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : args.demonprice;
  if (cap <= 0) return false;
  var match = page.match(/descitem\((\d+)\)/);
  if (!args.diamonds && import_kolmafia14.sessionStorage.getItem("checkedMall") !== "true") {
    import_kolmafia14.sessionStorage.setItem("checkedMall", "true");
    (0, import_kolmafia14.cliExecute)("mallcheck");
  }
  if (!match) {
    (0, import_kolmafia14.print)(
      `Couldn't figure out what the demon at ${room.pos} wants`,
      "red"
    );
    return false;
  }
  var item = (0, import_kolmafia14.descToItem)(match[1]);
  if (args.diamonds && !(item.inebriety > 0)) {
    (0, import_kolmafia14.print)("Unrecognized booze request at " + room.pos + ". Skipping.", "gray");
    return false;
  }
  var price = args.diamonds ? (0, import_kolmafia14.mallPrice)(item) : (0, import_kolmafia14.historicalPrice)(item);
  if (!(price > 0 && price <= cap)) {
    if (!args.diamonds || args.list) (0, import_kolmafia14.print)(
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
    if (!args.diamonds || args.list) (0, import_kolmafia14.print)(`Demon wants ${item} but you don't have any, skipping`, "gray");
    return false;
  }
  return true;
}

// src/actions/diamonds.ts
var import_kolmafia18 = require("kolmafia");

// src/actions/drinks.ts
var import_kolmafia15 = require("kolmafia");
function _slicedToArray5(r, e) {
  return _iterableToArrayLimit5(r, e) || _unsupportedIterableToArray10(r, e) || _nonIterableRest5();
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
function _toConsumableArray8(r) {
  var a = _iterableToArray8(r);
  return a === r ? _arrayLikeToArray10(r) : a || _unsupportedIterableToArray10(r) || _nonIterableSpread8();
}
function _nonIterableSpread8() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArray8(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done; ) o.push(t.value);
    return o;
  }
}
function _createForOfIteratorHelper9(r, t) {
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
    var _iterator = _createForOfIteratorHelper9(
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
  var _iterator2 = _createForOfIteratorHelper9(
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
      (0, import_kolmafia15.print)("Missing drinks (up to 10 cheapest within cap): " + _toConsumableArray8(missing).sort((_ref, _ref2) => {
        var _ref3 = _slicedToArray5(_ref, 1), a = _ref3[0];
        var _ref4 = _slicedToArray5(_ref2, 1), b = _ref4[0];
        return prices.get(a) - prices.get(b);
      }).slice(0, 10).map((_ref5) => {
        var _ref6 = _slicedToArray5(_ref5, 2), drink2 = _ref6[0], n = _ref6[1];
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

// src/actions/preview.ts
var import_kolmafia17 = require("kolmafia");

// src/actions/piles.ts
var import_kolmafia16 = require("kolmafia");
function ownKeys5(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread5(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys5(Object(t), true).forEach(function(r2) {
      _defineProperty8(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys5(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _defineProperty8(e, r, t) {
  return (r = _toPropertyKey9(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey9(t) {
  var i = _toPrimitive9(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive9(t, e) {
  if ("object" != typeof t && "function" != typeof t || !t) return t;
  for (var i, o, r = _toPrimitive9.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--; ) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function _createForOfIteratorHelper10(r, t) {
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
var resistanceFile = "crimbo26_resistance.json";
function pileKey(map, room) {
  return room.pos + " " + map.poiName(room);
}
function isPile(map, room) {
  return Number(room.poiType) === 7 || /\bpile of (hot|cold|spooky|stench|sleaze) gems\b/i.test(map.poiName(room));
}
function readRequirements() {
  var raw = (0, import_kolmafia16.fileToBuffer)(resistanceFile);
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
function scanPiles(map) {
  if ((0, import_kolmafia16.handlingChoice)() || (0, import_kolmafia16.currentRound)() > 0) {
    throw new Error("Finish your current choice or fight before scanning.");
  }
  var local = readRequirements();
  var turns = (0, import_kolmafia16.myTurncount)();
  var adventures = (0, import_kolmafia16.myAdventures)();
  var found = 0;
  var cached = 0;
  var unknown = 0;
  var rooms = map.sortedRooms();
  var piles = rooms.filter((room2) => matchesElement(room2.element) && isPile(map, room2));
  var unused = piles.filter((room2) => !map.isUsed(room2));
  var available = unused.filter((room2) => !map.isLocked(room2));
  var cache = withShared(map, local, available);
  (0, import_kolmafia16.print)("Map: " + rooms.length + " rooms, " + piles.length + " gem piles, " + (piles.length - unused.length) + " used, " + (unused.length - available.length) + " locked, " + available.length + " to check.");
  if (!piles.length) {
    var examples = rooms.filter((room2) => /gem|pile/i.test(map.poiName(room2))).slice(0, 5).map((room2) => room2.poiType + " " + map.poiName(room2));
    (0, import_kolmafia16.print)("No gem piles recognized. Gem-related POIs: " + (examples.join(", ") || "none"), "red");
    return;
  }
  var _iterator = _createForOfIteratorHelper10(
    available
  ), _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      var room = _step.value;
      var key2 = pileKey(map, room);
      var level = requirement(cache, key2);
      if (level >= 0) {
        cached++;
        (0, import_kolmafia16.print)(key2 + " requires " + level + (key2 in local ? " (cached)" : " (shared)"), "gray");
        continue;
      }
      try {
        var page = (0, import_kolmafia16.visitUrl)("crimbo26.php?action=poi&pos=" + room.pos, false);
        level = parseRequirement(page, map.poiName(room));
      } finally {
        (0, import_kolmafia16.visitUrl)("crimbo26.php?action=leave", false);
      }
      if ((0, import_kolmafia16.myTurncount)() !== turns || (0, import_kolmafia16.myAdventures)() !== adventures) {
        throw new Error("Turn or adventure count changed at " + key2 + ". Stopping scan.");
      }
      if ((0, import_kolmafia16.handlingChoice)() || (0, import_kolmafia16.currentRound)() > 0) {
        throw new Error("Still in a choice or fight at " + key2 + ". Stopping scan.");
      }
      if (level < 0) {
        unknown++;
        (0, import_kolmafia16.print)(key2 + " requirement unknown. Retry with lower resistance.", "red");
        continue;
      }
      remember(local, key2, level);
      found++;
      (0, import_kolmafia16.print)(key2 + " requires " + level, "blue");
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  (0, import_kolmafia16.print)("Gem piles: " + found + " new, " + cached + " cached, " + unknown + " unknown.");
}
function remember(local, key2, level) {
  local[key2] = level;
  if (!(0, import_kolmafia16.bufferToFile)(JSON.stringify(local), resistanceFile)) {
    throw new Error("Could not save " + resistanceFile);
  }
}
function withShared(map, local, rooms) {
  if (!args.fetch || args.nofetch) return local;
  var missing = /* @__PURE__ */ new Map();
  var _iterator2 = _createForOfIteratorHelper10(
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
  var cache = _objectSpread5({}, local);
  try {
    var _JSON$parse = JSON.parse((0, import_kolmafia16.visitUrl)("https://crimbo26.lib.co.nz/piles.json", false)), piles = _JSON$parse.piles;
    if (!Array.isArray(piles)) throw new Error("Malformed pile data");
    var count = 0;
    var _iterator3 = _createForOfIteratorHelper10(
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
    (0, import_kolmafia16.print)("Using " + count + " shared pile requirements for this run.");
    return cache;
  } catch (_unused) {
    (0, import_kolmafia16.print)("Shared pile data unavailable. Using local requirements.", "red");
    return local;
  }
}

// src/actions/preview.ts
function printStop(map, room, cache, label) {
  var line = label + " (" + room.pos + ") " + map.poiName(room) + " [" + room.element + "]";
  if (isPile(map, room)) {
    var level = requirement(cache, pileKey(map, room));
    line += level < 0 ? " | requirement unknown" : " | requires " + level + " | ~" + 2 * level + " gems";
  }
  (0, import_kolmafia17.print)(line);
}
function orderedTargets(map, rooms, cache) {
  var rank = (room) => requirement(cache, pileKey(map, room));
  var piles = rooms.filter((room) => isPile(map, room));
  piles.sort((a, b) => rank(b) - rank(a) || a.element.localeCompare(b.element));
  if (!args.visit) {
    estimatePiles(map, piles, cache, rooms.length - piles.length);
    if (args.list && args.minres === void 0) {
      rooms.filter((room) => !isPile(map, room)).forEach(
        (room) => printStop(map, room, cache, "Non-gem target")
      );
    }
    return [];
  }
  if (args.minres !== void 0) {
    var minimum = args.minres;
    var selected = piles.filter((room) => rank(room) >= minimum);
    (0, import_kolmafia17.print)("Matching gem piles: " + selected.length + " of " + piles.length);
    return selected;
  }
  var next = 0;
  return rooms.map((room) => isPile(map, room) ? piles[next++] : room);
}
function estimatePiles(map, piles, cache, others) {
  var elements = ["Hot", "Cold", "Spooky", "Stench", "Sleaze"];
  var totals = elements.map((element) => ({
    element,
    resistance: (0, import_kolmafia17.numericModifier)(element + " Resistance"),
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
      if (args.list && args.minres === void 0) printStop(map, room, cache, "Unestimated");
      return;
    }
    if (args.minres !== void 0 && level < args.minres) {
      below++;
      return;
    }
    row.highest = Math.max(row.highest, level);
    if (!args.maxres && row.resistance < level) {
      blocked++;
    } else if (turns >= budget) {
      over++;
      if (args.list && args.maxres) printStop(map, room, cache, "Beyond budget");
    } else {
      if (args.list) printStop(map, room, cache, "Planned #" + (turns + 1));
      row.gems += 2 * level;
      row.turns++;
      turns++;
      gems += 2 * level;
    }
  });
  (0, import_kolmafia17.print)("Estimate only: 2 gems per required resistance, 1 turn per pile. " + (args.maxres ? "Assuming unlimited resistance." : "Current gear and buffs."), "blue");
  var turnText = (n) => n + (n === 1 ? " turn" : " turns");
  totals.forEach((row) => {
    var peak = args.list || args.maxres ? ", highest known " + (row.highest < 0 ? "n/a" : row.highest) : "";
    (0, import_kolmafia17.print)(row.element + " (res " + row.resistance + peak + "): " + row.gems + " gems, " + turnText(row.turns));
  });
  (0, import_kolmafia17.print)("Estimated total: " + gems + " gems, " + turnText(turns) + ". No turns spent.", "blue");
  (0, import_kolmafia17.print)("Excluded: " + below + " below minres, " + blocked + " need more resistance, " + over + " beyond turn budget, " + unknown + " unknown.");
  if (unknown) {
    (0, import_kolmafia17.print)("Run crimbohell scan to fill missing requirements. Use minres=0 to skip unknowns when visiting.", "red");
  }
  if (others && args.minres === void 0) {
    (0, import_kolmafia17.print)(others + " non-gem POIs excluded from estimates. They may cost turns with visit.", "red");
  }
  (0, import_kolmafia17.print)(args.maxres ? "Remove maxres and add visit to collect with actual resistance." : "Add visit to spend turns.");
}

// src/actions/diamonds.ts
function _slicedToArray6(r, e) {
  return _iterableToArrayLimit6(r, e) || _unsupportedIterableToArray12(r, e) || _nonIterableRest6();
}
function _nonIterableRest6() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArrayLimit6(r, l) {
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
function diamondVeins(map) {
  var includeDemons = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : true;
  if (!matchesElement("physical")) throw new Error("Diamonds require element=physical.");
  if (args.turns !== void 0 && !Number.isSafeInteger(args.turns)) throw new Error("Use whole-number turns.");
  var neutral = map.sortedRooms().filter(
    (room2) => room2.element === "physical" && !map.isLocked(room2) && !map.isUsed(room2)
  );
  var veins = neutral.filter((room2) => map.isDiamondVein(room2));
  var log = readVeins();
  var plan = chooseGear(!!args.stack, log);
  var rate = plan ? estimate(log, plan) : 4.5;
  var cap = includeDemons ? args.demonprice : 0;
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
  (0, import_kolmafia18.print)(veins.length + " available neutral Gem Veins. Shared neutral Sober Demon candidates: " + demons.length + ". Giant veins excluded.", "blue");
  (0, import_kolmafia18.print)(plan ? "Vein gear: " + describe(plan) + " (~" + rate.toFixed(2) + " diamonds/turn)" : "No eligible mining gear. Veins excluded from estimate.");
  if (includeDemons && cap === 0) (0, import_kolmafia18.print)("Skipping Sober Demons for this route.");
  if (demons.length) {
    (0, import_kolmafia18.print)("First try drinks up to " + cap + " Meat (" + (args.demonbuy ? "purchases enabled" : "inventory only") + "). Shared trades may disappear.");
  }
  if (!args.visit) {
    (0, import_kolmafia18.print)("Veins alone: ~" + fallback * rate + " diamonds in " + fallback + " turns.");
    if (trades) (0, import_kolmafia18.print)("With " + trades + " successful trades: ~" + best + " diamonds in " + (trades + backups) + " turns.");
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
    (0, import_kolmafia18.print)("Preview only. Add visit to check requests and collect.");
    return;
  }
  if (!budget || !drinks.route.length && !veins.length) return;
  if ((0, import_kolmafia18.handlingChoice)() || (0, import_kolmafia18.currentRound)() > 0) throw new Error("Finish your current encounter first.");
  var diamond = import_kolmafia18.Item.get("Hell diamond");
  var start = (0, import_kolmafia18.myTurncount)();
  var initial = (0, import_kolmafia18.itemAmount)(diamond);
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
        if (reachedTurnLimit() || (0, import_kolmafia18.myAdventures)() <= 0) break;
        if (drink && !args.demonbuy && !(0, import_kolmafia18.itemAmount)(drink)) continue;
        checked++;
        var before = (0, import_kolmafia18.myTurncount)();
        var adv = (0, import_kolmafia18.myAdventures)();
        if (lastBurn !== before) {
          burnExcessMp(false);
          lastBurn = before;
        }
        if (args.list) printStop(map, room, {}, "Checking");
        var pos = room.pos;
        var url = "crimbo26.php?action=poi&pos=" + pos;
        try {
          var page = (0, import_kolmafia18.visitUrl)(url, false);
          var offer = (0, import_kolmafia18.handlingChoice)() ? (0, import_kolmafia18.availableChoiceOptions)()[1] : "";
          if (before !== (0, import_kolmafia18.myTurncount)() || adv !== (0, import_kolmafia18.myAdventures)()) throw new Error("Unexpected demon opening cost at " + pos);
          if (offer && !/leave|walk away/i.test(offer)) drinks.observe(room, page);
          if (offer && !/leave|walk away/i.test(offer) && shouldFeedDemon(page, room, cap)) {
            var _current$match, _page$match;
            var current = (0, import_kolmafia18.handlingChoice)() ? page : (0, import_kolmafia18.visitUrl)(url, false);
            var option = (0, import_kolmafia18.handlingChoice)() ? (0, import_kolmafia18.availableChoiceOptions)()[1] : "";
            if (before === (0, import_kolmafia18.myTurncount)() && adv === (0, import_kolmafia18.myAdventures)() && !reachedTurnLimit() && option && !/leave|walk away/i.test(option) && ((_current$match = current.match(/descitem\((\d+)\)/)) === null || _current$match === void 0 ? void 0 : _current$match[1]) === ((_page$match = page.match(/descitem\((\d+)\)/)) === null || _page$match === void 0 ? void 0 : _page$match[1])) {
              if (args.list) printStop(map, room, {}, "Trading");
              (0, import_kolmafia18.runChoice)(1);
            }
          }
        } finally {
          (0, import_kolmafia18.visitUrl)("crimbo26.php?action=leave", false);
        }
        var spent = (0, import_kolmafia18.myTurncount)() - before;
        if ((0, import_kolmafia18.handlingChoice)() || (0, import_kolmafia18.currentRound)() > 0 || spent < 0 || spent > 1) {
          throw new Error("Unexpected Sober Demon result at " + pos + ". Stopping.");
        }
        if (spent === 1) completed++;
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    if (!veins.length || reachedTurnLimit() || (0, import_kolmafia18.myAdventures)() <= 0) return;
    if (!plan) throw new Error("No eligible tool. Equip a mattock or Mer-kin digpick.");
    withGear(plan, () => {
      var consecutiveEmpty = 0;
      var _iterator2 = _createForOfIteratorHelper11(
        veins
      ), _step2;
      try {
        var _loop = function _loop2() {
          var room2 = _step2.value;
          if (reachedTurnLimit() || (0, import_kolmafia18.myAdventures)() <= 0) return 0;
          if (lastBurn !== (0, import_kolmafia18.myTurncount)()) {
            lastBurn = (0, import_kolmafia18.myTurncount)();
            burnExcessMp(false);
          }
          var pos2 = room2.pos;
          var validate = () => {
            var current2 = map.rooms.get(room2.id);
            if (!current2 || !map.isDiamondVein(current2) || map.poiName(current2) !== map.poiName(room2)) {
              throw new Error("Ineligible diamond vein at " + pos2);
            }
            verifyGear(plan);
          };
          var turn = (0, import_kolmafia18.myTurncount)();
          var adventures = (0, import_kolmafia18.myAdventures)();
          var submitted = false;
          var _loop22 = function _loop23() {
            validate();
            if (args.list) printStop(map, room2, {}, attempt ? "Retrying" : "Visiting");
            try {
              var page2 = (0, import_kolmafia18.visitUrl)("crimbo26.php?action=poi&pos=" + pos2, false);
              var options = (0, import_kolmafia18.handlingChoice)() ? (0, import_kolmafia18.availableChoiceOptions)() : {};
              if ((0, import_kolmafia18.myTurncount)() !== turn || (0, import_kolmafia18.myAdventures)() !== adventures) {
                throw new Error("Unexpected vein opening cost at " + pos2);
              }
              var choices = Object.entries(options).filter(
                (_ref3) => {
                  var _ref4 = _slicedToArray6(_ref3, 2), label = _ref4[1];
                  return /\b(mine|dig|gather|collect|pick up)\b/i.test(String(label)) && !/pick[ -]?axe|crimbonium|leave|walk away|giant|\((?!1(?: adventure)?\))\d/i.test(String(label));
                }
              );
              if (Object.keys(options).length > 0 && choices.length !== 1 || /hell (ruby|rubies|sapphire|hematite|amethyst|emerald)|giant vein/i.test(page2)) {
                (0, import_kolmafia18.print)("No clear ordinary collection option at " + pos2 + ". Stopping. Options: " + JSON.stringify(options), "red");
                return { v: { v: void 0 } };
              }
              if (!choices.length) return 0;
              validate();
              recordVein(log, room2.x, room2.y, () => {
                submitted = true;
                return (0, import_kolmafia18.runChoice)(Number(choices[0][0]));
              });
              return 1;
            } finally {
              (0, import_kolmafia18.visitUrl)("crimbo26.php?action=leave", false);
              if (!submitted && ((0, import_kolmafia18.myTurncount)() !== turn || (0, import_kolmafia18.myAdventures)() !== adventures)) {
                throw new Error("Unexpected vein opening or exit cost at " + pos2);
              }
              if ((0, import_kolmafia18.handlingChoice)() || (0, import_kolmafia18.currentRound)() > 0) throw new Error("Unexpected encounter at " + pos2);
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
            if (args.list || skippedVeins <= 3) (0, import_kolmafia18.print)("Skipping " + pos2 + " after two empty choice lists.", "gray");
            if (++consecutiveEmpty >= 10) {
              (0, import_kolmafia18.print)("10 consecutive unavailable veins. Stopping to avoid repeated requests.", "red");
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
    if (skippedVeins) (0, import_kolmafia18.print)("Unavailable veins skipped: " + skippedVeins);
    if (demons.length) (0, import_kolmafia18.print)("Neutral Sober Demon turns: " + completed + ". Checked " + checked + ", skipped or unavailable " + (demons.length - completed) + ".");
    (0, import_kolmafia18.print)("Hell diamonds gained: " + ((0, import_kolmafia18.itemAmount)(diamond) - initial) + ". Turns spent: " + ((0, import_kolmafia18.myTurncount)() - start) + ".", "blue");
  }
}

// src/actions/resistance.ts
var import_kolmafia19 = require("kolmafia");
function _createForOfIteratorHelper12(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray13(r)) || t && r && "number" == typeof r.length) {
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
function _unsupportedIterableToArray13(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray13(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray13(r, a) : void 0;
  }
}
function _arrayLikeToArray13(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _classCallCheck8(a, o) {
  if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties8(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || false, o.configurable = true, "value" in o && (o.writable = true), Object.defineProperty(e, _toPropertyKey10(o.key), o);
  }
}
function _createClass8(e, r, t) {
  return r && _defineProperties8(e.prototype, r), t && _defineProperties8(e, t), Object.defineProperty(e, "prototype", { writable: false }), e;
}
function _defineProperty9(e, r, t) {
  return (r = _toPropertyKey10(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey10(t) {
  var i = _toPrimitive10(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive10(t, e) {
  if ("object" != typeof t && "function" != typeof t || !t) return t;
  for (var i, o, r = _toPrimitive10.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--; ) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
var MAXIMIZE_SWITCHES = "+switch left-hand man, +switch Exotic Parrot, +switch Cooler Yeti, +switch Mu, +switch Gross Prophet, -tie";
var ALL_RES_MAXIMIZE = `all res, ${MAXIMIZE_SWITCHES}`;
var RESIST_BUFFS = $effects`Elemental Saucesphere, Astral Shell, Scariersauce, Scarysauce`;
function wear(expr, element, target) {
  maximizeCached([expr]);
  if (resistance(element) < target) {
    (0, import_kolmafia19.maximize)(expr, 0, 0, -1, "equip");
  }
}
function resistance(element) {
  return (0, import_kolmafia19.numericModifier)(`${element} Resistance`);
}
var ResistancePlanner = /* @__PURE__ */ (function() {
  function ResistancePlanner2() {
    _classCallCheck8(this, ResistancePlanner2);
    _defineProperty9(
      this,
      "allResOutfit",
      /* @__PURE__ */ new Map()
    );
    _defineProperty9(
      this,
      "bestSpecialized",
      /* @__PURE__ */ new Map()
    );
  }
  return _createClass8(ResistancePlanner2, [{ key: "wearAllRes", value: function wearAllRes() {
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
    var _iterator = _createForOfIteratorHelper12(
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
    (effect) => !have(effect) && have((0, import_kolmafia19.toSkill)(effect))
  ).reduce(
    (total, effect) => total + Math.max(0, (0, import_kolmafia19.numericModifier)(effect, `${element} Resistance`)),
    0
  );
}
function specialize(element, needed) {
  wear(`${element} Resistance, ${MAXIMIZE_SWITCHES}`, element, needed);
  var _iterator2 = _createForOfIteratorHelper12(
    RESIST_BUFFS
  ), _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
      var effect = _step2.value;
      if (resistance(element) >= needed) {
        break;
      }
      if (have(effect) || !have((0, import_kolmafia19.toSkill)(effect)) || (0, import_kolmafia19.numericModifier)(effect, `${element} Resistance`) <= 0 || (0, import_kolmafia19.mpCost)((0, import_kolmafia19.toSkill)(effect)) >= (0, import_kolmafia19.myMp)()) {
        continue;
      }
      if (effect === $effect`Scariersauce`) {
        if (!have($item`velour viscometer`)) continue;
        if ((0, import_kolmafia19.equippedAmount)($item`velour viscometer`) === 0) {
          var oldEquip = (0, import_kolmafia19.equippedItem)($slot`acc1`);
          (0, import_kolmafia19.equip)($slot`acc1`, $item`velour viscometer`);
          (0, import_kolmafia19.useSkill)((0, import_kolmafia19.toSkill)(effect));
          (0, import_kolmafia19.equip)($slot`acc1`, oldEquip);
          continue;
        }
      }
      (0, import_kolmafia19.useSkill)((0, import_kolmafia19.toSkill)(effect));
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return resistance(element);
}

// src/actions/poi.ts
function _createForOfIteratorHelper13(r, t) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!e) {
    if (Array.isArray(r) || (e = _unsupportedIterableToArray14(r)) || t && r && "number" == typeof r.length) {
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
function _toConsumableArray9(r) {
  var a = _iterableToArray9(r);
  return a === r ? _arrayLikeToArray14(r) : a || _unsupportedIterableToArray14(r) || _nonIterableSpread9();
}
function _nonIterableSpread9() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray14(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray14(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray14(r, a) : void 0;
  }
}
function _iterableToArray9(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done; ) o.push(t.value);
    return o;
  }
}
function _arrayLikeToArray14(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function visitPois(map, targets) {
  var poiNames = _toConsumableArray9(
    new Set(
      map.sortedRooms().filter((room2) => room2.poiType !== 10).map((room2) => map.poiName(room2))
    )
  ).filter((poi) => poi !== "");
  var wanted = [];
  var failed = false;
  var _iterator = _createForOfIteratorHelper13(
    targets
  ), _step;
  try {
    var _loop = function _loop2() {
      var target = _step.value;
      var search = ` ${target.toLowerCase().trim()} `;
      var matches = poiNames.filter(
        (poi) => ` ${poi.toLowerCase()} `.includes(search)
      );
      if (!matches.length && /^pile of (hot|cold|spooky|stench|sleaze) gems$/i.test(target)) return 0;
      if (matches.length === 1) {
        wanted.push(matches[0]);
        return 0;
      }
      failed = true;
      if (matches.length === 0) {
        (0, import_kolmafia20.print)(`Don't know the POI: ${target}`, "red");
      } else {
        (0, import_kolmafia20.print)(
          `'${target}' matches too many POIs: ${matches.join(", ")}`,
          "red"
        );
      }
    }, _ret;
    for (_iterator.s(); !(_step = _iterator.n()).done; ) {
      _ret = _loop();
      if (_ret === 0) continue;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  if (failed) {
    (0, import_kolmafia20.printHtml)(
      `<font color="purple">Valid POIs are: ${poiNames.sort().map(
        (s, ind) => `<font color="${ind % 2 === 0 ? "darkgreen" : "lightgreen"}">${s}</font>`
      ).join(", ")}</font>`
    );
    return;
  }
  if (wanted.some((name) => /\bvein\b/i.test(name))) {
    if (args.minres !== void 0 || args.maxres) throw new Error("Resistance filters apply only to gem piles.");
    if (wanted.length !== 1 || !/^(?:a )?gem vein$/i.test(wanted[0])) {
      throw new Error("Use diamonds alone for neutral ordinary veins. Giant and mixed vein targets are disabled.");
    }
    if (args.autores) throw new Error("autores requires gem piles.");
    diamondVeins(map, false);
    return;
  }
  var candidates = map.sortedRooms().filter(
    (room2) => wanted.includes(map.poiName(room2)) && matchesElement(room2.element) && !map.isUsed(room2) && !map.isLocked(room2)
  );
  var local = readRequirements();
  var cache = withShared(map, local, candidates);
  var rooms = orderedTargets(map, candidates, cache);
  if (!args.visit || !rooms.length || reachedTurnLimit()) return;
  ensureFree();
  var planner = args.autores ? new ResistancePlanner() : void 0;
  if (planner && rooms.some((room2) => !isPile(map, room2))) throw new Error("autores requires gem piles.");
  var original = (0, import_kolmafia20.myFamiliar)();
  if (planner && !(0, import_kolmafia20.cliExecute)("checkpoint")) throw new Error("Could not save outfit.");
  try {
    if (planner && rooms.some((room2) => requirement(cache, pileKey(map, room2)) > resistance(room2.element))) {
      planner.wearAllRes();
    }
    var lastBurnCheck = -1;
    var skipped = 0;
    var _iterator2 = _createForOfIteratorHelper13(
      rooms
    ), _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
        var room = _step2.value;
        if (reachedTurnLimit()) break;
        if (lastBurnCheck !== (0, import_kolmafia20.myTurncount)()) {
          lastBurnCheck = (0, import_kolmafia20.myTurncount)();
          burnExcessMp(false);
        }
        if (visitRoom(map, room, local, cache, planner) === false) skipped++;
        ensureFree();
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    if (skipped) (0, import_kolmafia20.print)("Unreachable piles skipped: " + skipped + ". Use list for details.");
  } finally {
    if (planner) {
      try {
        if ((0, import_kolmafia20.myFamiliar)() !== original && !(0, import_kolmafia20.useFamiliar)(original)) (0, import_kolmafia20.print)("Could not restore familiar.", "red");
      } finally {
        if (!(0, import_kolmafia20.cliExecute)("outfit checkpoint")) (0, import_kolmafia20.print)("Could not restore outfit.", "red");
      }
    }
  }
}
function ensureFree() {
  if ((0, import_kolmafia20.handlingChoice)() || (0, import_kolmafia20.currentRound)() > 0) throw new Error("Finish the current choice or fight before visiting.");
}
function visitRoom(map, room, local, cache, planner) {
  var name = map.poiName(room);
  if ([3, 13].includes(Number(room.poiType)) || /\bvein\b/i.test(name)) {
    throw new Error("Veins require the dedicated diamond route.");
  }
  var key2 = pileKey(map, room);
  for (var attempt = 0; attempt < 2; attempt++) {
    var level = requirement(cache, key2);
    if (planner && level >= 0 && !planner.reach(room.element, level)) {
      if (args.list) (0, import_kolmafia20.print)("Skipping " + key2 + ", cannot reach " + level + " resistance.", "red");
      return false;
    }
    ensureFree();
    if (reachedTurnLimit()) return;
    var turns = (0, import_kolmafia20.myTurncount)();
    var adv = (0, import_kolmafia20.myAdventures)();
    if (args.list) printStop(map, room, cache, attempt ? "Retrying" : "Visiting");
    try {
      var page = (0, import_kolmafia20.visitUrl)("crimbo26.php?action=poi&pos=" + room.pos, false);
      if ((0, import_kolmafia20.handlingChoice)()) {
        if ((room.poiType === 5 || /sober demon/i.test(name)) && !shouldFeedDemon(page, room)) return;
        if ((0, import_kolmafia20.handlingChoice)() && !reachedTurnLimit()) (0, import_kolmafia20.runChoice)(1);
        return;
      }
      var needed = isPile(map, room) ? parseRequirement(page, name) : -1;
      if (needed >= 0) {
        remember(local, key2, needed);
        cache[key2] = needed;
        (0, import_kolmafia20.print)(key2 + " requires " + needed + " resistance.");
        if (!planner || needed === level || needed < (args.minres ?? 0)) return;
      } else if (attempt) {
        (0, import_kolmafia20.print)("No choice available at " + key2, "red");
      }
    } finally {
      (0, import_kolmafia20.visitUrl)("crimbo26.php?action=leave", false);
    }
    if (turns !== (0, import_kolmafia20.myTurncount)() || adv !== (0, import_kolmafia20.myAdventures)()) return;
  }
}

// src/index.ts
function main() {
  var argString = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
  Args.fill(args, argString);
  if (args.help) {
    Args.showHelp(args);
    return;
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
  if (args.autores && (!args.visit || args.diamonds || args.farm || args.scan || args.dump || args.zone)) {
    throw new Error("Use autores only with visit for gem piles.");
  }
  var labyrinth = new Labyrinth();
  labyrinth.load();
  setTurnLimit(args.turns);
  if (args.maxres && args.visit) {
    throw new Error("maxres is preview-only. Remove visit to plan or remove maxres to collect.");
  }
  if (args.diamonds) {
    if (args.farm || args.scan || args.zone || args.dump || args.minres !== void 0 || args.maxres || args.turns !== void 0 && !Number.isInteger(args.turns)) {
      throw new Error("Use diamonds with list, visit, noburn, stack, demonprice, demonbuy, diamondvalue or whole-number turns.");
    }
    if (!Number.isSafeInteger(args.demonprice) || args.demonprice < 0) {
      throw new Error("Use a nonnegative whole Meat value for demonprice.");
    }
    diamondVeins(labyrinth);
  } else if (args.scan) {
    scanPiles(labyrinth);
  } else if (args.minres !== void 0 && (!Number.isInteger(args.minres) || args.minres < 0 || args.farm)) {
    throw new Error("Use minres with a nonnegative integer for gem collection only.");
  } else if (args.dump) {
    dumpRooms(labyrinth);
  } else if (args.zone) {
    printZones(labyrinth, args.zone);
  } else if (args.farm) {
    if (args.visit) farmZone(labyrinth, args.farm);
    else
      (0, import_kolmafia21.print)("Add visit to spend turns farming.", "red");
  } else {
    visitPois(labyrinth, args.targetpoi);
  }
}
