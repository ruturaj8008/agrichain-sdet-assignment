"""
AgriChain SDET Assignment - Problem 1
Find the length of the longest substring without repeating characters.
"""

from __future__ import annotations
import sys


def longest_unique_substring_length(text: str) -> int:
    """
    Calculate the length of the longest contiguous substring in `text`
    that contains no repeated characters.

    Uses a two-pointer sliding window that tracks the most recent position
    of each character seen so far.

    Time Complexity: O(n), where n is the length of `text`.
    Space Complexity: O(min(n, charset_size)).

    Args:
        text: Input string to evaluate.

    Returns:
        Length of the longest substring with all unique characters.

    Raises:
        TypeError: If `text` is not a string.
    """
    if not isinstance(text, str):
        raise TypeError(f"Expected a string input, got {type(text).__name__}.")

    last_seen_index: dict[str, int] = {}
    window_start = 0
    best_length = 0

    for current_index, char in enumerate(text):
        # If the character appeared inside the active window, advance the start
        # pointer just past its previous occurrence.
        if char in last_seen_index and last_seen_index[char] >= window_start:
            window_start = last_seen_index[char] + 1

        last_seen_index[char] = current_index
        current_length = current_index - window_start + 1
        if current_length > best_length:
            best_length = current_length

    return best_length


def longest_unique_substring(text: str) -> tuple[str, int]:
    """
    Return both the first longest substring without repeating characters
    and its length.

    Args:
        text: Input string to evaluate.

    Returns:
        A tuple of (substring, length).

    Raises:
        TypeError: If `text` is not a string.
    """
    if not isinstance(text, str):
        raise TypeError(f"Expected a string input, got {type(text).__name__}.")

    last_seen_index: dict[str, int] = {}
    window_start = 0
    best_start = 0
    best_length = 0

    for current_index, char in enumerate(text):
        if char in last_seen_index and last_seen_index[char] >= window_start:
            window_start = last_seen_index[char] + 1

        last_seen_index[char] = current_index
        current_length = current_index - window_start + 1
        if current_length > best_length:
            best_length = current_length
            best_start = window_start

    return text[best_start : best_start + best_length], best_length


def main() -> None:
    if len(sys.argv) > 1:
        raw_input = " ".join(sys.argv[1:])
    else:
        raw_input = input("Enter a string: ")

    substring, length = longest_unique_substring(raw_input)
    print(f"Input: \"{raw_input}\"")
    print(f"Longest substring without repeating characters: \"{substring}\"")
    print(f"Length: {length}")


if __name__ == "__main__":
    main()
