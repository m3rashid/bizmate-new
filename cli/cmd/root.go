package cmd

import (
	"fmt"
	"os"

	"github.com/spf13/cobra"
)

var rootCmd = &cobra.Command{
	Use:   "bizcli",
	Short: "bizcli (or Bizmate CLI) aids in bizmate local development",
	Long: `bizcli (or Bizmate CLI) is a cli tool for managing bizmate local development operations
It has commands and primitives to help you with your local development operations.`,
	Run: func(cmd *cobra.Command, args []string) {
	},
}

func Execute() {
	if err := rootCmd.Execute(); err != nil {
		fmt.Fprintf(os.Stderr, "Oops. An error while executing bizcli '%s'\n", err)
		os.Exit(1)
	}
}
