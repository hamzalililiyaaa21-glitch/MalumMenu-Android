import { ObsidianLayout, add, CENTER } from "frida-java-menu";
import { UnityUtils } from "../../utils/UnityUtils";
import { ModuleManager } from "../../core/ModuleManager";
import { HostModule } from "../../modules/Host";

export class HostTab {
    static draw(layout: ObsidianLayout) {
        const host = layout.textView("Host Ayarları");
        host.gravity = CENTER;
        add(host);

        add(layout.button("Oyunu Zorla Başlat", UnityUtils.run(() => ModuleManager.get(HostModule)?.forceStartGame())));
        add(layout.button("Toplantıyı Atla", UnityUtils.run(() => ModuleManager.get(HostModule)?.skipMeeting())));
    }
}
