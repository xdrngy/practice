function TableBuild(d, e, c) {
  e.append($("table/").addClass("Tbl"))
    .append($("<caption/>").html(c))
    .append($("<thead/>").append($("<tr/>")))
    .append(
      $("<tbody/>").append($("<tr/>").append($("<td/>").html("Loading..."))),
    );

  const SkipArray = [];
  //create thead row using JSON keys
  //length minus 2, last two fields are Status and Message
  let th = e.find("table last-child thead tr");
  let len = d.length;
  if (len <= 2) {
    th.append($("<th/>").html("No Data"));
    return;
  }
  let flds = Object.keys(d[1]);
  for (let i = 0; i < flds.length - 2; i++) {
    if (flds[i].includes("__")) {
      SkipArray.push(i);
      continue;
    }
    let coltitle = flds[i].replaceAll("_", " ").trim();
    coltitle = coltitle.replaceAll("888", "<br/>");
    coltitle = coltitle.replaceAll("999", "/");
    coltitle = coltitle.replaceAll("99", "-");
    th.append(
      $("<th/>")
        .html(coltitle)
        .addClass(flds[i] + " ColSort"),
    );
  }

  let tb = e.find("table last-child tbody");
  for (let i = 2; i < len; i++) {
    tb.append($("<tr/>"));
    let tr = e.find("table:last-child tbody tr:last");

    for (let x = 0; x < flds.length - 2; x++) {
      if (SkipArray.includes(x)) {
        continue;
      }
      tr.append($("<td/>").html(d[i][flds[x]]));
    }
  }
}
