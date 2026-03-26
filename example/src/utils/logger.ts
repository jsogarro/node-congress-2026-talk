import chalk from "chalk";

/**
 * Chalk-based colored console output helpers
 */
export const log = {
  info(msg: string): void {
    console.log(msg);
  },

  success(msg: string): void {
    console.log(chalk.green("✓ " + msg));
  },

  warn(msg: string): void {
    console.log(chalk.yellow("⚠ " + msg));
  },

  error(msg: string): void {
    console.log(chalk.red("✗ " + msg));
  },

  step(label: string, msg: string): void {
    console.log(chalk.cyan(`[${label}]`) + " " + msg);
  },
};
