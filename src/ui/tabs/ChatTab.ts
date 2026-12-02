import { ObsidianLayout, add, CENTER } from "frida-java-menu";
import { State } from "../../data/State";

export class ChatTab {
    static draw(layout: ObsidianLayout) {
        const chat = layout.textView("Sohbet Ayarları");
        chat.gravity = CENTER;
        add(chat);

        add(layout.toggle("Sohbeti Zorla Aç", (state: boolean) => { State.enableChat = state; }));
    }
}
