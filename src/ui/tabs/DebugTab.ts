import Java from "frida-java-bridge";
import { add, CENTER, ObsidianLayout, toast } from "frida-java-menu";
import { JavaUtils } from "../../utils/JavaUtils";
import { UnityUtils } from "../../utils/UnityUtils";

export class DebugTab {
    static draw(layout: ObsidianLayout) {
        const debugTab = layout.textView("Sistem Bilgisi (Debug)");
        debugTab.gravity = CENTER;
        add(debugTab);

        const debugText = [
            `Frida v${Frida.version}`,
            `Unity Sürümü: ${Il2Cpp.unityVersion}`,
            `Android Sürümü: ${Java.androidVersion}`,
            `Platform: ${Process.platform}`,
            `PID: ${Process.id}`
        ];
        for (const text of debugText) {
            add(layout.textView(text));
        }

        add(layout.button("Ana Menüye Dön", () => { UnityUtils.LoadScene("MainMenu"); }));
        add(layout.button("Oyundan Çık", () => { toast("Oyundan çıkılıyor...", 0); }, () => { JavaUtils.exitFromApp(); }));
    }
}
