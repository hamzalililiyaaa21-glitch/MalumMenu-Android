import { ObsidianLayout, add, CENTER } from "frida-java-menu";
import { State } from "../../data/State";
import { UnityUtils } from "../../utils/UnityUtils";
import { ModuleManager } from "../../core/ModuleManager";
import { PassiveModule } from "../../modules/Passive";

export class PassiveTab {
    static draw(layout: ObsidianLayout) {
        const passive = layout.textView("Pasif Ayarlar");
        passive.gravity = CENTER;
        add(passive);

        // Tüm Kozmetikleri Aç
        add(
            layout.toggle("Tüm Eşyaları Aç (Kozmetikler)", (state: boolean) => {
                State.unlockCosmetics = state;
            })
        );

        // Tam Çözünürlük
        add(
            layout.toggle(
                "Tam Çözünürlük",
                UnityUtils.run((state: boolean) => {
                    ModuleManager.get(PassiveModule)?.toggleFullResolution(state);
                })
            )
        );

        // Bağlantı Kopma Cezası
        add(
            layout.toggle("Bağlantı Kopma Cezasını Kaldır", (state: boolean) => {
                State.noPenalties = state;
            })
        );

        // Analitik Kapatma
        add(
            layout.toggle("Analitiği Kapat", (state: boolean) => {
                State.disableAnalytics = state;
            })
        );

        // Klavye Modu
        add(
            layout.toggle("Klavye Modu", (state: boolean) => {
                State.keyboardMode = state;
            })
        );
        
        add(layout.textView("Not: Klavye modu sadece harici klavye bagliyken calisir."));
    }
}
