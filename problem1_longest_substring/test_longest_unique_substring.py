"""Unit tests for Problem 1: longest substring without repeating characters."""

import unittest
from longest_unique_substring import (
    longest_unique_substring,
    longest_unique_substring_length,
)


class TestLongestUniqueSubstring(unittest.TestCase):
    def test_assignment_examples(self) -> None:
        self.assertEqual(longest_unique_substring_length("abcabcbb"), 3)
        self.assertEqual(longest_unique_substring("abcabcbb"), ("abc", 3))

        self.assertEqual(longest_unique_substring_length("bbbbb"), 1)
        self.assertEqual(longest_unique_substring("bbbbb"), ("b", 1))

    def test_empty_and_single_character(self) -> None:
        self.assertEqual(longest_unique_substring_length(""), 0)
        self.assertEqual(longest_unique_substring(""), ("", 0))

        self.assertEqual(longest_unique_substring_length("z"), 1)
        self.assertEqual(longest_unique_substring("z"), ("z", 1))

    def test_all_unique_characters(self) -> None:
        self.assertEqual(longest_unique_substring_length("agrichn"), 7)
        self.assertEqual(longest_unique_substring("agrichn"), ("agrichn", 7))

    def test_repeating_characters_in_middle_and_end(self) -> None:
        self.assertEqual(longest_unique_substring_length("pwwkew"), 3)
        self.assertEqual(longest_unique_substring_length("dvdf"), 3)
        self.assertEqual(longest_unique_substring_length("abba"), 2)
        self.assertEqual(longest_unique_substring_length("tmmzuxt"), 5)

    def test_case_sensitivity(self) -> None:
        # Uppercase and lowercase letters are treated as distinct characters
        self.assertEqual(longest_unique_substring_length("aAbBcC"), 6)
        self.assertEqual(longest_unique_substring_length("AaAa"), 2)

    def test_spaces_digits_and_special_characters(self) -> None:
        self.assertEqual(longest_unique_substring_length(" "), 1)
        self.assertEqual(longest_unique_substring_length("   "), 1)
        self.assertEqual(longest_unique_substring_length("a b c"), 3)
        self.assertEqual(longest_unique_substring_length("12312345"), 5)
        self.assertEqual(longest_unique_substring_length("a!@#a$%^"), 7)

    def test_unicode_characters(self) -> None:
        self.assertEqual(longest_unique_substring_length("caféé"), 4)
        self.assertEqual(longest_unique_substring_length("αβγδαβ"), 4)

    def test_large_input_performance(self) -> None:
        large_text = "abcdefghij" * 10_000
        self.assertEqual(longest_unique_substring_length(large_text), 10)

    def test_invalid_input_type_raises_type_error(self) -> None:
        with self.assertRaises(TypeError):
            longest_unique_substring_length(None)  # type: ignore[arg-type]
        with self.assertRaises(TypeError):
            longest_unique_substring_length(12345)  # type: ignore[arg-type]


if __name__ == "__main__":
    unittest.main()
