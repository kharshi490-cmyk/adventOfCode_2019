const { program } = require("./program");

const add = (machine) => {
    const { memory, pointer } = machine;
    const [, source1, source2, destination] = memory.slice(pointer, pointer + 4);
    memory[destination] = memory[source1] + memory[source2];
    machine.pointer += 4;

    return machine;
}

const mul = (machine) => {
    const { memory, pointer } = machine;
    const [, source1, source2, destination] = memory.slice(pointer, pointer + 4);
    memory[destination] = memory[source1] * memory[source2];
    machine.pointer += 4;

    return machine;
}

const halt = (machine) => {
    machine.isHalted = true;

    return machine;
}

const interpret = (...program) => {
    let machine = { memory: program, pointer: 0, isHalted: false };
    const opcodes = {
        1: add,
        2: mul,
        99: halt,
    }
    const { memory } = machine;

    while (!machine.isHalted) {
        const operation = memory[machine.pointer];

        if (!(operation in opcodes)) return program[0];

        machine = opcodes[operation](machine);
    }

    return program[0];
}

program[1] = 12;
program[2] = 2;
console.log(interpret(...program));

const getNounAndVerb = (...program) => {
    for (let noun = 0; noun < 100; noun++) {
        program[1] = noun;
        for (let verb = 0; verb < 100; verb++) {
            program[2] = verb;
            if (interpret(...program) === 19690720) return { noun, verb };
        }
    }
}

const { noun, verb } = getNounAndVerb(...program);
console.log(100 * noun + verb);

