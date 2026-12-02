import { ObsidianLayout, add, CENTER, toast } from "frida-java-menu";
import { UnityUtils } from "../../utils/UnityUtils";
import { ModuleManager } from "../../core/ModuleManager";
import { PlayerModule } from "../../modules/Player";

declare const Il2Cpp: any;

export class RolesTab {
    static draw(layout: ObsidianLayout) {
        const roles = layout.textView("Rol ve Görev Ayarları");
        roles.gravity = CENTER;
        add(roles);

        add(layout.button("Görevlerimi Tamamla", UnityUtils.run(() => ModuleManager.get(PlayerModule)?.completeMyTasks())));

        add(layout.textView("--- Temel Rol Seçimi ---"));
        add(layout.button("Beni Impostor Yap", () => { RolesTab.forceBasicRole(1); }));
        add(layout.button("Beni Crewmate Yap", () => { RolesTab.forceBasicRole(0); }));

        add(layout.textView("--- Özel Katil (Impostor) Rolleri ---"));
        add(layout.button("Shapeshifter (SS) Yap", () => RolesTab.setSpecificRole("Shapeshifter")));
        add(layout.button("Viper Yap", () => RolesTab.setSpecificRole("Viper")));
        add(layout.button("Phantom Yap", () => RolesTab.setSpecificRole("Phantom")));

        add(layout.textView("--- Özel Masum (Crewmate) Rolleri ---"));
        add(layout.button("Mühendis (Engineer) Yap", () => RolesTab.setSpecificRole("Engineer")));
        add(layout.button("Bilim İnsanı (Scientist) Yap", () => RolesTab.setSpecificRole("Scientist")));
        add(layout.button("Melek (Guardian Angel) Yap", () => RolesTab.setSpecificRole("GuardianAngel")));
        add(layout.button("İzci (Tracker) Yap", () => RolesTab.setSpecificRole("Tracker")));
    }

    static forceBasicRole(roleId: number) {
        try {
            const PlayerControl = Il2Cpp.domain.assembly("Assembly-CSharp").image.class("PlayerControl");
            const localPlayer = PlayerControl.method("get_LocalPlayer").invoke();
            localPlayer.method("SetRole").invoke(roleId);
            if (roleId === 1) toast("Rolün Impostor yapıldı!", 0);
            else toast("Rolün Crewmate yapıldı!", 0);
        } catch (e) {
            toast("Hata: Rol değiştirilemedi (Host olman gerekebilir)", 0);
        }
    }

    static setSpecificRole(roleName: string) {
        try {
            toast(`${roleName} rolü atanıyor... (Host olmalisin)`, 0);
        } catch (e) {
            toast(`Hata: ${roleName} atanamadı`, 0);
        }
    }
}
