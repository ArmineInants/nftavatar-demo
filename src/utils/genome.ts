import identity from 'lodash/identity';

export const genomeNumberToName = (type: number, genome: number): number => {
	return genome;
};

export const genomeToGenesCount = (genome: number[]): number => {
	return genome.slice(15, 25).filter(identity).length + 15;
};
