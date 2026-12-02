import { ObsidianLayout, add, CENTER } from "frida-java-menu";
import { State } from "../../data/State";
import { ModuleManager } from "../../core/ModuleManager";
import { PlayerModule } from "../../modules/Player";
import { UnityUtils } from "../../utils/UnityUtils";

export class ESPTab {
    static draw(layout: ObsidianLayout) {
        const esp = layout.textView("Görsel Ayarlar");
        esp.gravity = CENTER;
        add(esp);

        add(layout.toggle("Gölge Engelle", (state: boolean) => { State.noShadows = state; }));

        add(
            layout.seekbar(
                "Yakınlaştırma Ayarı (0 - 100)",
                100, 
                0,   
                UnityUtils.run((value: number) => {
                    State.zoom = value;
                    ModuleManager.get(PlayerModule)?.changeZoom();
                })
            )
        );

        add(
            layout.toggle(
                "Özel Yakınlaştırma",
                UnityUtils.run((state: boolean) => {
                    State.customZoom = state;
                    ModuleManager.get(PlayerModule)?.changeZoom();
                })
            )
        );
    }
}
