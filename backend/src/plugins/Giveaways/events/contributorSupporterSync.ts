import { guildPluginEventListener } from "vety";
import { syncGiveawaySupporter } from "../functions/supporterLevels.js";
import { GiveawaysPluginType } from "../types.js";

export const onContributorRoleChange = guildPluginEventListener<GiveawaysPluginType>()({
  event: "guildMemberUpdate",
  listener({ pluginData, args: { oldMember, newMember } }) {
    const role = pluginData.config.get().contributor_role_id;
    if (!role || oldMember.partial) return;
    const has = newMember.roles.cache.has(role);
    if (oldMember.roles.cache.has(role) === has) return;
    syncGiveawaySupporter(newMember.id, has).catch((err) => {
      // eslint-disable-next-line no-console
      console.error(`[GIVEAWAYS] Supporter sync failed for ${newMember.id}:`, err);
    });
  },
});
