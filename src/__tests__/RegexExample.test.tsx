import {RegexExample, type Task} from "../RegexExample";
import {describe, it} from "vitest";
import * as React from 'react';
import { render } from '@testing-library/react';

describe('A REGEX test', () => {
    const testRegexTask: Task = {
        title: 'A Regex Item',
        description: 'A Regex Description'
    }

    it('should regex find a passed in variable', () => {
        //Arrange

        render(<RegexExample {...testRegexTask} />)

    })
})