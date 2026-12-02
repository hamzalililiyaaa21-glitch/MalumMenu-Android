import { ObsidianLayout, add, CENTER, toast } from "frida-java-menu";
import { UnityUtils } from "../../utils/UnityUtils";
import { ModuleManager } from "../../core/ModuleManager";
import { PlayerModule } from "../../modules/Player";

// Derleme hatası vermemesi için IL2CPP'yi tanımlıyoruz
declare const Il2Cpp: any;

export class RolesTab {
    static draw(layout: ObsidianLayout) {
        const roles = layout.textView("Rol ve Görev Ayarları");
        roles.gravity = CENTER;
        add(roles);

        // Görevleri Tamamla
        add(
            layout.button(
                "Görevlerimi Tamamla",
                UnityUtils.run(() => ModuleManager.get(PlayerModule)?.completeMyTasks())
            )
        );

        add(layout.textView("--- Temel Rol Seçimi ---"));

        // Impostor Yap
        add(
            layout.button("Beni Impostor Yap", () => {
                RolesTab.forceBasicRole(1); // 1 = Impostor
            })
        );

        // Crewmate Yap
        add(
            layout.button("Beni Crewmate Yap", () => {
                RolesTab.forceBasicRole(0); // 0 = Crewmate
            })
        );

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

    // Temel rol atama fonksiyonu (Impostor veya Crewmate)
    static forceBasicRole(roleId: number) {
        try {
            const PlayerControl = Il2Cpp.domain.assembly("Assembly-CSharp").image.class("PlayerControl");
            const localPlayer = PlayerControl.method("get_LocalPlayer").invoke();
            
            // Rolü zorla değiştir (0 = Crewmate, 1 = Impostor)
            localPlayer.method("SetRole").invoke(roleId);
            
            if (roleId === 1) toast("Rolün Impostor yapıldı!", 0);
            else toast("Rolün Crewmate yapıldı!", 0);
            
        } catch (e) {
            toast("Hata: Rol değiştirilemedi (Host olman gerekebilir)", 0);
        }
    }

    // Özel roller için fonksiyon (Gelişmiş ağ kodları gerektirir)
    static setSpecificRole(roleName: string) {
        try {
            // Not: Bu roller için oyunun RoleManager sınıfına müdahale etmek gerekir.
            // Şimdilik sadece mesaj veriyoruz, gerçek atama için IL2CPP RPC kodları gerekli.
            toast(`${roleName} rolü atanıyor... (Host olmalisin)`, 0);
        } catch (e) {
            toast(`Hata: ${roleName} atanamadı`, 0);
        }
    }
}
