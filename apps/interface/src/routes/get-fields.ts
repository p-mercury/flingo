const fields = [
	"Pasanger in wrong seat",
	"Crying baby",
	"Pasanger in wrong boarding lane",
	"Queue at the toilets",
	"Bus to the airplane",
	"Dealayed flight",
	"Personal item in overhead locker",
	"Boarding from wrong end",
	"test9",
	"test10",
	"test11",
	"test12",
	"test13",
	"test14",
	"test15",
	"test16",
	"test17",
	"test18",
	"test19",
	"test20",
	"test21",
	"test22",
	"test23",
	"test24",
	"test25",
	"test26",
	"test27",
	"test28",
	"test29",
	"test30",
];

export function getFields(n: number) {
	if (n > fields.length) {
		throw new Error("n cant be larger then " + fields.length);
	}

	let i = 0;
	let output: string[] = Array(n);
	const used = new Set<number>();

	while (true) {
		const index = Math.floor(Math.random() * fields.length);
		if (!used.has(index)) {
			output[i] = fields[index];
			used.add(index);
			i++;
		}
		if (i === n) {
			break;
		}
	}

	return output;
}
