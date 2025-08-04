import { DataTypes, Model } from "sequelize";
import DataBase from "../db/DataBase";

const db = DataBase.getInstanse().getWorkoutDb()

class Phone extends Model {}

Phone.init(
    {
        // Model attributes are defined here
        firstName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        lastName: {
            type: DataTypes.STRING,
            // allowNull defaults to true
        },
    },
    {
        sequelize: db,
        modelName: "Phone",
    }
);



