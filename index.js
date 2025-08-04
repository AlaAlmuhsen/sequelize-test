import DataBase from "./db/DataBase.js";
import express from "express";
import { initModels } from "./db/init.js";
import { getPlayerModel } from "./models/Player.js";
import { getTeamModel } from "./models/Team.js";
const db = DataBase.getInstanse();

await db
    .initWorkoutDb()
    .then(async () => {
        const models = initModels(db);
        global.models = models;

        await db.getWorkoutDb().sync({ alter: true });

        const app = express();


        
            const teamWithPlayers = await getTeamModel().findOne({
                where : {
                    id: 1
                },
                include : getPlayerModel()
            })

            console.log(JSON.stringify(teamWithPlayers, null, 2));


        app.listen(8000, () => {
            console.log("app started at port 8000");
        });
    })
    .catch((e) => {
        console.log(e);
    });
