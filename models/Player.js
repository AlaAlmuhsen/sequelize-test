import { DataTypes, Model, Sequelize } from "sequelize";


let Player = null;

/**
 * 
 * @param {Sequelize} sequelize 
 * @returns {ModelCtor<Model<any, any>>}
 */
export function definePlayer(sequelize){
        Player = sequelize.define("player", {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true
            },
            playerName: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            playerAge: {
                type: DataTypes.INTEGER,
                defaultValue:0
            }
        }, {
            timestamps:true,
            modelName:"player",
            tableName:"player"
        })

        return Player
        
}


/**
 * 
 * @returns {ModelCtor<Model<any, any>>}
 */
export function getPlayerModel() {
    return Player;
}