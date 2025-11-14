const state = {
  count: 0,
};
interface ActionType {
  type: 'INC' | 'DEC' | 'RESET';
  payload: number;
}
export const CountReducer = (currentState = state,action:ActionType)=>{
    console.log('CountReducer - action',action);
    switch(action.type){
        case 'INC': {
            return {...currentState,count:currentState.count + action.payload};
        }
        case 'DEC': {
            return {...currentState,count:currentState.count - action.payload};
        }
        case 'RESET': {
            return {...currentState,count:0};
        }
        default: {
            return currentState;
        }   
    }
}