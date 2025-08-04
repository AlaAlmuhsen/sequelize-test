import { Sequelize } from "sequelize";

class DataBase {
    static instanse = null;
    _workoutDb;

    constructor() {
    }

    /**
     * 
     * @returns {DataBase}
     */
    static getInstanse() {
        if (!DataBase.instanse) {
            DataBase.instanse = new DataBase();
        }

        return DataBase.instanse;
    }

    // create connection and assign it to the workoutDb
    async initWorkoutDb() {
        if (this._workoutDb) {
            return;
        }

        console.debug(
            `Trying to Connect to workout ` +
            `mysql localhost -u workout -p Aa12345#`
        );

        const sequelize = new Sequelize(
            "workout", // database name
            "workout", // username
            "Aa12345#", // password
            {
                host: "localhost",
                dialect: "mysql",
                port: 3306,
                logging: (msg) => {
                    console.log("[MYSQL]", msg)
                },
                define:{
                    freezeTableName:true
                }
            },
            
        );

        await sequelize.authenticate();
        console.debug("Connected to workout Db Sucessfully")
        this._workoutDb = sequelize;
    }

    /**
     * 
     * @returns {Sequelize}
     */
    getWorkoutDb(){
        return this._workoutDb
    }
}


export default DataBase;