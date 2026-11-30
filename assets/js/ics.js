(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else { root.INV = root.INV || {}; root.INV.ics = api; }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  function two(n) { return String(n).padStart(2, "0"); }
  function ymd(d) { return d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate()); }
  function hm(d) { return two(d.getHours()) + ":" + two(d.getMinutes()); }
  function uidFor(id) {
    var a = 2166136261, b = 2166136261;
    for (var i = 0; i < id.length; i++) {
      a = Math.imul(a ^ id.charCodeAt(i), 16777619) >>> 0;
      b = Math.imul(b ^ (id.charCodeAt(i) + i + 1), 16777619) >>> 0;
    }
    return [("00000000" + a.toString(16)).slice(-8), ("0000" + ((b >>> 16) & 65535).toString(16)).slice(-4), ("0000" + (b & 65535).toString(16)).slice(-4), ("0000" + ((a >>> 16) & 65535).toString(16)).slice(-4), ("000000000000" + b.toString(16)).slice(-12)].join("-");
  }
  function event(C) {
    var s = new Date(C.date), e = new Date(s.getTime() + C.durationMinutes * 60000);
    return { id: C.eventId, title: C.title, description: C.description + " | " + C.mapsUrl, startDate: ymd(s), endDate: ymd(e), startTime: hm(s), endTime: hm(e), timeZone: C.timeZone, utcOffset: C.utcOffset, location: C.where, url: C.mapsUrl, uid: uidFor(C.eventId) };
  }
  function esc(s) { return String(s).replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;"); }
  function fold(line) {
    var enc = new TextEncoder(), out = "", cur = "", bytes = 0, ch;
    for (ch of line) {
      var n = enc.encode(ch).length;
      if (bytes + n > 75) { out += cur + "\r\n "; cur = ""; bytes = 1; }
      cur += ch; bytes += n;
    }
    return out + cur;
  }
  function utc(date, time, offset) {
    var m = /^([+-])(\d{2}):(\d{2})$/.exec(offset || "+00:00");
    var mins = m ? (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3])) : 0;
    var u = new Date(new Date(date + "T" + time + ":00Z").getTime() - mins * 60000);
    return u.getUTCFullYear() + two(u.getUTCMonth() + 1) + two(u.getUTCDate()) + "T" + two(u.getUTCHours()) + two(u.getUTCMinutes()) + "00Z";
  }
  function build(ev, now) {
    var stamp = (now || new Date()).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//El ultimo baile//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT", "UID:" + ev.uid, "DTSTAMP:" + stamp,
      "DTSTART:" + utc(ev.startDate, ev.startTime, ev.utcOffset), "DTEND:" + utc(ev.endDate, ev.endTime, ev.utcOffset),
      "SUMMARY:" + esc(ev.title), "DESCRIPTION:" + esc(ev.description), "LOCATION:" + esc(ev.location), "URL:" + ev.url, "STATUS:CONFIRMED",
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + esc(ev.title), "TRIGGER:-P1D", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].map(fold).join("\r\n") + "\r\n";
  }
  return { event: event, build: build };
});
