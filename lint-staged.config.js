module.exports = {
	"src/**/*.{js,jsx,ts,tsx}": [
		() => "tsc -p tsconfig.json --noEmit",
		"yarn eslint --fix",
		"yarn prettier",
	]
}