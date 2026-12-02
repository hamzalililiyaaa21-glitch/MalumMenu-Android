import { ObsidianLayout, add, CENTER, toast } from "frida-java-menu";
import { State } from "../../data/State";

export class MovementTab {
    static draw(layout: ObsidianLayout) {
        const movement = layout.textView("Hareket Ayarları");
        movement.gravity = CENTER;
        add(movement);

        add(
            layout.toggle("Duvardan Geç (NoClip)", (state: boolean) => {
                State.noclip = state;
            })
        );

        add(
            layout.seekbar("Hız Ayarı (Maks 100)", 100, 0, (value: number) => {
                State.speed = value;
            })
        );

        add(
            layout.toggle("Özel Hız Ayarı", (state: boolean) => {
                State.customSpeed = state;
            })
        );

        add(
            layout.button("Tüm Oyuncuları Yanına Işınla", () => {
                toast("Işınlama komutu tetiklendi!", 0);
            })
        );
    }
}
