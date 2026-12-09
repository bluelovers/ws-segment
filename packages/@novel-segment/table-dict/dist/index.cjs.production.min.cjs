"use strict";

Object.defineProperty(exports, "__esModule", {
  value: !0
});

var t = require("@novel-segment/loaders/segment"), e = require("@lazy-cjk/zh-table-list/list"), r = require("@novel-segment/table-core-abstract");

function notNum(t) {
  return "number" != typeof t || Number.isNaN(t);
}

class TableDict extends r.AbstractTableDictCore {
  exists(t) {
    return super.exists(t);
  }
  __handleInput(t, e) {
    let r, s, n, i;
    if ("string" == typeof t ? r = t : Array.isArray(t) ? [r, s, n, ...i] = t : ({w: r, p: s, f: n} = t), 
    "string" != typeof r || "" === r) throw new TypeError(JSON.stringify(t));
    if (!e && (null === s || null === n)) {
      let t = this.exists(r);
      t && (null === s && (s = t.p), null === n && (n = t.f));
    }
    return s = notNum(s) ? 0 : s, n = notNum(n) ? 0 : n, {
      data: {
        w: r,
        p: s,
        f: n
      },
      plus: i
    };
  }
  add(t, r) {
    let s, n, i;
    {
      let e = this.__handleInput(t, r);
      ({w: s, p: n, f: i} = e.data);
    }
    if (r && this.exists(s)) return this;
    this._add({
      w: s,
      p: n,
      f: i,
      s: !0
    });
    let u = this;
    return this.options.autoCjk && e.textList(s).forEach(function(t) {
      t === s || u.exists(t) || u._add({
        w: t,
        p: n,
        f: i
      });
    }), this;
  }
  _add({w: t, p: e, f: r, s}) {
    let n = t.length;
    this.TABLE[t] = {
      p: e,
      f: r,
      s
    }, this.TABLE2[n] || (this.TABLE2[n] = {}), this.TABLE2[n][t] = this.TABLE[t];
  }
  remove(t) {
    let {data: e} = this.__handleInput(t);
    return this._remove(e), this;
  }
  _remove({w: t}) {
    let e = t.length;
    return delete this.TABLE[t], this.TABLE2[e] && delete this.TABLE2[e][t], this;
  }
  stringify(e = "\n") {
    return Object.entries(this.TABLE).reduce(function(e, [r, {p: s, f: n}]) {
      let i = t.stringifyLine([ r, s, n ]);
      return e.push(i), e;
    }, []).join("string" == typeof e ? e : "\n");
  }
}

Object.defineProperty(exports, "IDICT", {
  enumerable: !0,
  get: function() {
    return r.IDICT;
  }
}), Object.defineProperty(exports, "IDICT2", {
  enumerable: !0,
  get: function() {
    return r.IDICT2;
  }
}), Object.defineProperty(exports, "IOptions", {
  enumerable: !0,
  get: function() {
    return r.IOptions;
  }
}), exports.TableDict = TableDict, exports.default = TableDict, exports.notNum = notNum;
//# sourceMappingURL=index.cjs.production.min.cjs.map
