import { definePlayer } from "../models/Player.js";
import { defineTeam } from "../models/Team.js";
import DataBase from "./DataBase.js";

/**
 * 
 * @param {DataBase} db 
 * @returns { object }
 */
export function initModels(db){
    const workoutDb = db.getWorkoutDb();

    const Player = definePlayer(workoutDb);
    const Team = defineTeam(workoutDb);

    Team.hasMany(Player, {foreignKey: "teamId",  onDelete: "CASCADE"});
    Player.belongsTo(Team, { foreignKey: "teamId" });
    

    return {
        Player
    }
}