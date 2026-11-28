const events = require('../data/events.json');
const buildings = require('../data/buildings.json');

function wealth({tech={},facilities=[],defenses=[],pcs=0,recruits=0,powered=0}) {
    const rates=buildings.wealthCalculation.techPoints;
    const technology=Object.entries(tech).reduce((sum,[key,n])=>sum+n*rates[key],0);
    const structures=[...facilities,...defenses].reduce((sum,x)=>sum+x.wealthPoints*(x.quantity ?? 1),0);
    return technology+structures+10*pcs+5*recruits+2*powered;
}

class Storyteller {
    constructor(persona='Cassandra',colony={tech:{industrial:2},pcs:3},die=s=>1+Math.floor(Math.random()*s)) {
        this.name=persona.split(' ')[0];
        if (!['Cassandra','Phoebe','Randy'].includes(this.name)) throw Error('Choose Cassandra, Phoebe or Randy');
        this.colony=colony; this.die=die; this.day=1;
        this.next=1+this.gap(); this.quest=1+9+die(6);
    }
    gap() {
        const roll=this.die(10);
        if (this.name==='Phoebe') return 8+Math.floor((roll-1)/2);
        if (this.name==='Randy') return roll%2 ? 2 : 3;
        return roll<=3 ? 4 : roll<=7 ? 5 : 6;
    }
    grade() {
        if (this.name==='Randy') {
            const r=this.die(20);
            return r<=5 ? 'minor' : r<=18 ? null : r===19 ? 'major' : 'extreme';
        }
        if (this.name==='Phoebe') {
            if (this.day<=20) return 'minor';
            const r=this.die(10);return r<=7?'minor':r<=9?'major':'extreme';
        }
        if (this.day<=10) return 'minor';
        const r=this.die(10);
        if (this.day<=30) return r%2 ? 'minor':'major';
        return r<=4 ? 'minor' : r===10 && wealth(this.colony)>=50 ? 'extreme':'major';
    }
    dailyUpdate() {
        this.day++;
        const result={day:this.day,wealth:wealth(this.colony),scheduled:this.day===this.next};
        if (result.scheduled) {
            result.grade=this.grade();
            if (result.grade) {
                const table=events[result.grade]; result.event=table[this.die(table.length)-1];
            }
            this.next=this.day+this.gap();
        }
        if (this.day===this.quest) { result.questOffer=true; this.quest=this.day+9+this.die(6); }
        return result;
    }
}
if(require.main===module) {
    for(const name of (process.argv[2] ? [process.argv[2]] : ['Cassandra','Phoebe','Randy'])) {
        const storyteller=new Storyteller(name);
        console.log(name,'arrival on day 1');
        for(let day=2;day<=31;day++) {
            const result=storyteller.dailyUpdate();
            if(result.scheduled || result.questOffer) console.log(result);
        }
    }
}
module.exports={wealth,Storyteller};
