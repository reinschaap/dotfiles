import { View } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { exec, theme } from "herdr";
import { links } from "./links.js";

export default class Links extends View {
  render(cx) {
    const t = theme();
    return v_flex().size_full().bg(t.surface).p(10).gap(4).text_size(13).child(
      h_flex().px(6).py(4).text_color(t.dim).font_semibold().child("Links"),
    ).children(
      links.map((link, i) =>
        v_flex().id(`link-${i}`).px(8).py(6).rounded(6).gap(2)
          .hover((s) => s.bg(t.raised))
          .on_click(() => { exec("open", [link.url]); })
          .child(h_flex().text_color(t.foreground).truncate().child(link.title))
          .child(h_flex().text_size(11).text_color(t.dim).truncate().child(link.url.replace(/^https?:\/\//, ""))),
      ),
    );
  }
}
