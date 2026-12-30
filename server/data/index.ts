import { Item } from "@shared/schema";
import { items as bodyWorship } from "./body_worship_slave";
import { items as bondage } from "./bondage_slave";
import { items as bulliedBoyfriend } from "./bullied_boyfriend_slave";
import { items as chastity } from "./chastity_slave";
import { items as cuckold } from "./cuckold_slave";
import { items as domestic } from "./domestic_slave";
import { items as edgeDenial } from "./edge___denial_slave";
import { items as financial } from "./financial_slave";
import { items as furniture } from "./furniture_slave";
import { items as humiliation } from "./humiliation_slave";
import { items as newTasks } from "./new_tasks";
import { items as painDiscipline } from "./pain___discipline_slave";
import { items as pet } from "./pet_slave";
import { items as protocol } from "./protocol_slave";
import { items as ritual } from "./ritual_slave";
import { items as service } from "./service_slave";
import { items as sexualService } from "./sexual_service_slave";
import { items as sissy } from "./sissy_slave";
import { items as submissiveSex } from "./submissive_sex_slave";
import { items as training } from "./training_slave";

export const ITEMS: Item[] = [
  ...bodyWorship,
  ...bondage,
  ...bulliedBoyfriend,
  ...chastity,
  ...cuckold,
  ...domestic,
  ...edgeDenial,
  ...financial,
  ...furniture,
  ...humiliation,
  ...newTasks,
  ...painDiscipline,
  ...pet,
  ...protocol,
  ...ritual,
  ...service,
  ...sexualService,
  ...sissy,
  ...submissiveSex,
  ...training,
];

export const CATEGORIES = Array.from(new Set(ITEMS.flatMap(item => {
  const cats = item.categories && item.categories.length > 0 ? item.categories : [item.category];
  return cats;
})));
