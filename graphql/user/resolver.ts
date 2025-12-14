import { Resolvers } from "../../resolvers-types";
export const resolver:Resolvers ={
    Query: { 
        getUsers: async (parent , args , context , info)=>{
            return [];
        }
     }
}