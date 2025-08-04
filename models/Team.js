import { DataTypes, Model, Sequelize } from "sequelize";

let Team = null;

/**
 *
 * @param {Sequelize} sequelize
 * @returns {ModelCtor<Model<any, any>>}
 */
export function defineTeam(sequelize) {
    Team = sequelize.define("team", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        teamName: {
            type: DataTypes.STRING,
            allowNull: false,
            unique:true
        },
        teamCountry: {
            type: DataTypes.STRING,
            allowNull: true,
        },
    }, {
        tableName:"team",
        timestamps:true
    });

    
    return Team;
}

/**
 *
 * @returns {ModelCtor<Model<any, any>>}
 */
export function getTeamModel() {
    return Team;
}
