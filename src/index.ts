#!/usr/bin/env node

import { Command } from 'commander'

import { registerCreateCommand } from './commands/create.js'

const program = new Command()

program.name('knguyen-cli').description('CLI scaffold project from templates')

registerCreateCommand(program)

await program.parseAsync()
