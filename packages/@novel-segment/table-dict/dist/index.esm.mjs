import { stringifyLine as t } from "@novel-segment/loaders/segment";

import { textList as e } from "@lazy-cjk/zh-table-list/list";

import { AbstractTableDictCore as s } from "@novel-segment/table-core-abstract";

export { IDICT, IDICT2, IOptions } from "@novel-segment/table-core-abstract";

function notNum(t) {
  return "number" != typeof t || Number.isNaN(t);
}

class TableDict extends s {
  exists(t) {
    return super.exists(t);
  }
  __handleInput(t, e) {
    let s, r, i, n;
    if ("string" == typeof t ? s = t : Array.isArray(t) ? [s, r, i, ...n] = t : ({w: s, p: r, f: i} = t), 
    "string" != typeof s || "" === s) throw new TypeError(JSON.stringify(t));
    if (!e && (null === r || null === i)) {
      let t = this.exists(s);
      t && (null === r && (r = t.p), null === i && (i = t.f));
    }
    return r = notNum(r) ? 0 : r, i = notNum(i) ? 0 : i, {
      data: {
        w: s,
        p: r,
        f: i
      },
      plus: n
    };
  }
  add(t, s) {
    let r, i, n;
    {
      let e = this.__handleInput(t, s);
      ({w: r, p: i, f: n} = e.data);
    }
    if (s && this.exists(r)) return this;
    this._add({
      w: r,
      p: i,
      f: n,
      s: !0
    });
    let l = this;
    return this.options.autoCjk && e(r).forEach(function(t) {
      t === r || l.exists(t) || l._add({
        w: t,
        p: i,
        f: n
      });
    }), this;
  }
  _add({w: t, p: e, f: s, s: r}) {
    let i = t.length;
    this.TABLE[t] = {
      p: e,
      f: s,
      s: r
    }, this.TABLE2[i] || (this.TABLE2[i] = {}), this.TABLE2[i][t] = this.TABLE[t];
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
    return Object.entries(this.TABLE).reduce(function(e, [s, {p: r, f: i}]) {
      let n = t([ s, r, i ]);
      return e.push(n), e;
    }, []).join("string" == typeof e ? e : "\n");
  }
}

export { TableDict, TableDict as default, notNum };
//# sourceMappingURL=index.esm.mjs.map
